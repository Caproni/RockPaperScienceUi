---
id: deploying-applications-with-kubernetes
title: 'Deploying Applications with Kubernetes'
author: Edmund Bennett
date: 2026-12-29
theme: computing-and-code
sub_theme: orchestration
tags:
  - kubernetes
  - orchestration
  - deployment
  - infrastructure
  - openshift
summary: >-
  Kubernetes is a control loop for keeping a fleet of containers in a desired state. A practical
  tour of pods, deployments, services, probes, rollouts, and the operational discipline that
  makes declarative deployment work.
image_url: '/assets/article-images/deploying-applications-with-kubernetes.png'
image_caption: 'The Kubernetes logo. Image: Wikimedia Commons.'
references:
  - 'Burns, B. et al. (2016). Borg, Omega, and Kubernetes. ACM Queue, 14(1).'
  - 'Kubernetes Authors (2024). Kubernetes Concepts: Pods, Deployments, Services, Probes, Horizontal Pod Autoscaler.'
  - 'Kubernetes Authors (2024). Kubernetes API Conventions and Declarative Configuration.'
  - 'CNCF (2024). Kubernetes Documentation: Security, Resource Management, and Cluster Architecture.'
  - 'Red Hat (2024). OpenShift Routes and Kustomize deployment guides.'
---

## From one container to a fleet

A container image answers the question "what does this program need to run?" It does not answer "which machine should run it, what happens when that machine dies, how do callers find it, and how do we replace it with a new version without dropping requests?" Those questions belong to **orchestration**.

Kubernetes emerged from Google's internal experience with Borg and Omega, was open-sourced in 2014, and reached version 1.0 in 2016 under the Cloud Native Computing Foundation. Its central idea is not especially complicated: you declare the state you want, and a set of controllers continuously works to make the cluster match it. If a pod disappears, a controller creates another. If you ask for three replicas and only two are healthy, the scheduler finds a home for the third. If a node fails, workloads are rescheduled elsewhere. The cluster is a **reconciliation loop**, not a sequence of imperative commands.

That distinction — declarative desired state versus imperative "do this now" — is the conceptual core. `kubectl apply -f k8s/` submits a description of intent; the control plane figures out how to converge on it. The same manifests can be reviewed in git, applied to a staging cluster, and applied to production. The cluster becomes, in effect, a versioned configuration file that happens to run processes.

## The moving parts

The **control plane** consists of the API server (the front door for all requests), `etcd` (the consistent key-value store holding cluster state), the scheduler (which chooses nodes for new pods), and controller managers (which watch state and act on differences). Each **worker node** runs a kubelet (the local agent that starts and stops containers via the Container Runtime Interface), a network proxy, and the container runtime itself.

Everything revolves around a handful of objects:

- **Pod:** the smallest deployable unit. One or more containers sharing a network namespace, IP address, and optional volumes. Pods are deliberately ephemeral; their IP addresses are not stable identities.
- **Deployment:** declares a desired number of identical pods via a ReplicaSet and manages rolling updates and rollbacks. A new image tag triggers a controlled replacement rather than a mass restart.
- **Service:** a stable virtual IP and DNS name that forwards traffic to a dynamic set of pods selected by labels. This is the answer to ephemeral pod IPs.
- **Ingress / Gateway API / OpenShift Route:** HTTP(S) entry into the cluster, with host-based or path-based routing and optional edge TLS termination.
- **ConfigMap and Secret:** configuration and sensitive values injected as environment variables or mounted files (with the important caveat that a plain Kubernetes Secret is base64-encoded, not encrypted at rest without additional measures).
- **Volumes and PersistentVolumeClaims:** storage whose lifecycle can outlive a pod.
- **Probes:** `readinessProbe` decides whether a pod should receive traffic; `livenessProbe` decides whether it should be restarted; `startupProbe` protects slow-starting applications from premature liveness failures.
- **Requests and limits:** CPU and memory _requests_ guide the scheduler and are used for HPA calculations; _limits_ cap consumption and can trigger throttling or OOM kills.
- **HorizontalPodAutoscaler (HPA):** adjusts replica count based on observed metrics; **PodDisruptionBudget (PDB):** limits how many pods voluntary disruptions such as node drains may take down at once.

## A deployment in practice

Consider the manifests that deploy this very site on OpenShift. A `Deployment` runs one replica of the nginx-based image with a named `http` container port on `8080`, `readinessProbe` and `livenessProbe` hitting `/healthz`, `imagePullPolicy: IfNotPresent`, and `API_URL` supplied as an environment variable. A `securityContext` sets `runAsNonRoot: true`, `readOnlyRootFilesystem: true`, `allowPrivilegeEscalation: false`, and drops all Linux capabilities; writable `emptyDir` volumes are mounted at `/tmp` and `/var/cache/nginx` so nginx can write its PID and temporary files. A `Service` exposes port 80 targeting the named port `http`, and a `Route` terminates TLS at the edge. An HPA scales on CPU utilisation, a PDB asks for at least one available pod, and a `kustomization.yaml` ties the resources together so `kubectl apply -k k8s/` is reproducible.

That small system contains several reusable lessons. **Probes are contracts**: `/healthz` forces the application to declare what "healthy" means, and readiness and liveness answer different questions. **Security context belongs in the manifest**, not in a wiki page — declaring non-root and read-only root filesystems makes the runtime enforce the intent. **Named ports decouple layers**: the Route refers to `targetPort: http` rather than a bare number that might change between Service and container. And **environment-based configuration** (`API_URL`) lets the same image serve multiple environments without a rebuild.

Two mistakes from this repository's own history are worth flagging as warnings. First, an image tag of `:latest` is convenient for a default manifest but makes rollbacks and reproducibility impossible; CI should push an immutable `:<commit-sha>` tag and production should deploy that digest or SHA tag explicitly. Second, a literal `${{ github.sha }}` inside a Kubernetes YAML file is _not_ expanded by `kubectl` — GitHub Actions expressions only interpolate inside workflow files. Manifests and CI templates have different substitution rules, and confusing them produces a broken deployment.

## Stateless by default, stateful by choice

The Deployment object assumes its pods are interchangeable: any replica can be killed and replaced without losing data. That is a good fit for a web frontend or an API server that reads from an external database, and it is why stateless workloads are the easiest things to run on Kubernetes. Stateful applications — databases, queues, search indexes — require a different mental model. A `StatefulSet` gives pods stable identities and ordered startup, while `PersistentVolumeClaims` bind storage to a particular pod. Even then, running a distributed database on Kubernetes means understanding storage classes, volume expansion, backup, failover, and the interaction between the cluster's scheduling decisions and the database's own replication protocol. For many teams, the pragmatic answer is to let a managed database service handle state and keep Kubernetes for stateless compute.

Progressive delivery builds on the same primitives. A rolling update replaces pods gradually, but more ambitious strategies such as blue-green or canary releases add a traffic-splitting layer — via Ingress weights, a service mesh, or a Gateway API implementation — so a new version can be exposed to a small fraction of users before a full rollout. None of that is magic; it is the same reconciliation loop combined with deliberate traffic policy, observability, and a fast path back to the previous image tag.

## What Kubernetes does not do for free

Kubernetes is often described as a platform for running platforms, and that is both a compliment and a warning. It provides primitives, not opinions about your application's correctness. It will happily restart a pod in a crash loop forever; it will route traffic to a pod whose readiness probe passes but whose database connection is broken; it will schedule an HPA to scale up a service whose bottleneck is an external API.

The operational overhead is real. Cluster upgrades, certificate rotation, RBAC, ingress controllers, storage classes, observability, secrets management, and upgrade skew between control plane and nodes are all ongoing responsibilities. For a single static site with modest traffic, a managed PaaS or a small VM with nginx and a container is often the rational choice. Running Kubernetes is justified when you actually need its coordination capabilities — many teams, many services, heterogeneous workloads, self-healing requirements, or an existing platform team to operate it.

Cost and energy follow the same logic.Bin-packing many small workloads onto fewer nodes can reduce idle capacity, but the control plane, logging, monitoring, and over-generous CPU/memory _requests_ consume resources of their own. Setting requests accurately from observed usage, using scale-to-zero where appropriate, and avoiding default "big" replicas are capacity decisions with direct financial and environmental consequences.

## Rollouts, failure, and human discipline

Deployment is a risk-management activity. A sensible rollout uses immutable image tags, modest `maxSurge`/`maxUnavailable` settings in the Deployment strategy, readiness probes that gate traffic, and a clear rollback path (`kubectl rollout undo`). PDBs protect voluntary disruptions; HPAs protect against load spikes but can also amplify a downstream failure if scaling targets the wrong metric. Resource requests should be measured rather than guessed, because they determine both scheduling and autoscaling.

There is a human dimension too. Declarative manifests invite review, code ownership, and GitOps-style workflows — but they also invite a false sense that the YAML _is_ the system. The system is the YAML plus the cluster's current state plus the controllers plus the underlying nodes plus the people who respond when the reconciliation loop cannot converge. Good operations treat manifests as living hypotheses, verified by probes, dashboards, and deliberate failure testing.

## Evidence and uncertainty

Kubernetes's design is well documented in the Borg/Omega/Kubernetes paper and the official API conventions, but claims about its universal superiority are not established facts. Whether it reduces cost or improves reliability depends heavily on workload scale, team expertise, and the alternative being compared. Its declarative model is powerful precisely because controllers converge asynchronously; that also means "applied" does not always equal "converged", and debugging requires understanding controller logs and events rather than just checking whether a command returned zero.

For a small site like Rock Paper Science, Kubernetes is more an engineering case study than a necessity — and that is arguably the healthiest way to learn it: start with a working container, write explicit probes and security contexts, use immutable tags, and only add orchestration complexity when the problem actually demands it. The point of declarative infrastructure is not to make simple things look sophisticated; it is to make genuinely complex systems legible and recoverable.
