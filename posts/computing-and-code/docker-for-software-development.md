---
id: docker-for-software-development
title: 'Docker for Software Development'
author: Edmund Bennett
date: 2026-12-29
theme: computing-and-code
sub_theme: containers
tags:
  - docker
  - containers
  - build-systems
  - development
  - reproducibility
summary: >-
  Containers solved the "works on my machine" problem by turning an environment into a versioned,
  reproducible artefact. A practical look at images, layers, build discipline, and what containers
  do and do not isolate.
image_url: '/assets/article-images/docker-for-software-development.webp'
image_caption: 'Docker commands in a terminal. Image: Wikimedia Commons.'
references:
  - 'Merkel, D. (2014). Docker: Lightweight Linux Containers for Consistent Development and Deployment. Linux Journal, 2014(239).'
  - 'Linux Foundation / Open Container Initiative (2017). OCI Image Format Specification.'
  - 'Docker, Inc. (2023). Dockerfile reference and Best practices for writing Dockerfiles.'
  - 'National Institute of Standards and Technology (2019). SP 800-190: Application Container Security Guide.'
  - 'Walsh, L. et al. (2022). Buildah and Podman: Daemonless Container Tools. Red Hat documentation.'
---

## The problem nobody wanted to admit

"Works on my machine" is not a joke so much as a confession. A developer's laptop accumulates half-remembered system libraries, a particular version of a runtime, environment variables set three projects ago, and a database installed for a weekend experiment. The application works there because the machine has quietly become part of the application. Move it to a colleague's laptop or a server, and the invisible dependency asserts itself.

Virtual machines were an early answer: package an entire operating system with the app. That works, but a full guest OS for every service is heavy — gigabytes of disk, slow boots, a hypervisor boundary, and a patching burden for operating systems whose only job is to host one program. Containers take a different approach. They keep the host kernel and isolate _processes_, giving each application its own filesystem view, process tree, network namespace, and resource limits. The result is closer to a disciplined `chroot` with superpowers than to a virtual machine.

Docker, released in 2013, did not invent Linux containers. Kernel primitives such as `namespaces` (isolating PIDs, mounts, network interfaces, users) and `cgroups` (limiting CPU, memory, and I/O) had existed for years, as had Solaris Zones, FreeBSD jails, and LXC. What Docker supplied was a **usable packaging format and workflow**: a declarative `Dockerfile`, layered content-addressable images, a registry, and a CLI that made the whole chain feel ordinary. Standardization through the Open Container Initiative (OCI) later separated the image and runtime specifications from any single vendor, allowing tools such as Buildah and Podman to build and run the same images without a daemon.

## An image is a recipe, not a machine

A container image is a stack of read-only filesystem layers plus metadata: environment variables, entrypoint, working directory, user, exposed ports. When a container starts, Docker adds a thin writable layer on top; the underlying layers are shared and immutable. Two containers from the same base image share those bytes on disk, and a rebuild only uploads the layers that changed.

That layered design makes the `Dockerfile` a form of executable documentation. A typical multi-stage build for a web application might look like this in spirit:

```dockerfile
FROM node:24-alpine AS build
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration=production

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime
COPY --from=build /build/dist /usr/share/nginx/html
```

Several habits are embedded in those few lines, and each one is worth articulating:

- **Copy the lockfile first and run `npm ci`, not `npm install`.** The dependency layer is cached when only application source changes, and the install is reproducible rather than quietly resolving newer minor versions.
- **Use a `.dockerignore`.** Without one, `COPY . .` drags `.git`, local virtual environments, `node_modules`, and build output into the image — slowing builds, bloating layers, and potentially leaking secrets.
- **Multi-stage builds separate build tools from runtime.** The final image contains nginx and static files, not the compiler, package manager, or development dependencies. A smaller image is faster to pull, has a smaller attack surface, and uses less storage and network energy.
- **Pin base images and prefer non-root runtimes.** `node:24-alpine` and `nginxinc/nginx-unprivileged` give predictable foundations; running nginx as UID 101 avoids the classic container footgun of a root process escaping a misconfigured daemon.
- **Add a `HEALTHCHECK` and a real entrypoint.** A container that starts successfully is not necessarily a container that is serving traffic.

Notice that the order of instructions is not stylistic. Because each `RUN`, `COPY`, and `ADD` creates a cacheable layer, putting frequently changing files before rarely changing dependencies destroys the cache and turns a ten-second rebuild into a two-minute one. A Dockerfile is simultaneously a build script, a cache strategy, and a security boundary.

## Containers as development infrastructure

The most immediate payoff is not deployment; it is **local development**. A `docker-compose.yml` (or the newer Compose specification) can describe an application, its database, a cache, and a message broker in one file. A new contributor runs one command and gets the same topology the team uses in staging. There is no half-day ritual of installing a specific PostgreSQL version and hoping the migration behaves the same way.

Containers also let developers test against realistic dependencies without polluting the host. Need to check a database migration against PostgreSQL 16 rather than whatever the laptop has? Run a disposable container, run the test, throw it away. Need to reproduce a bug reported on a different runtime version? Pull that exact image tag. Development becomes **ephemeral and reproducible** rather than an accumulation of local state.

Bind mounts and volumes are the practical friction point. Mounting source code into a container enables hot reload, but it also imports host-specific file permissions, line endings, and performance characteristics — especially on macOS and Windows, where filesystem bridging can be dramatically slower than native Linux. Named volumes solve persistent database data but introduce their own backup and lifecycle questions. Containers are stateless by default; **state is the part you must deliberately design**.

## The security and isolation reality

It is worth saying plainly: a container is **not a virtual machine**. Every container on a host shares the same Linux kernel. Namespaces and cgroups provide strong process isolation for ordinary workloads, but a kernel vulnerability can cross that boundary in a way it could not cross a hypervisor boundary. Rootless Docker, user namespaces, seccomp profiles, AppArmor, SELinux, and dropping Linux capabilities all narrow the exposure, but they do not change the underlying fact.

The bigger risk in practice is usually the **supply chain** rather than the kernel. A public base image with an outdated OpenSSL, a dependency installed from an unpinned URL, a `curl | sh` in the Dockerfile, or a secret baked into a layer (where it remains recoverable even after a later `RUN rm`) will cause more trouble than a exotic container escape. NIST SP 800-190 highlights image provenance, registry trust, and runtime configuration as the central security concerns. Treat a Dockerfile with the same review scepticism as application code: minimal bases, pinned digests for high-assurance builds, non-root users, no secrets in layers, and regular rebuilds.

There is also an institutional lesson here. Tools like Buildah and Podman emerged from a simple question: why should building a container require a long-lived root daemon on the host? Rootless, daemonless builds reduce the privileged surface and fit naturally into CI runners and Buildah-based pipelines — including the one that builds this very site.

## What containers do not solve

A container packages one process (or a small group of cooperating processes). It does not, by itself, decide where that container should run, replace a failed instance, roll out a new version across twenty nodes, balance traffic, manage secrets, or scale with demand. Those are **orchestration** problems, and reaching for Kubernetes to solve them is a separate decision — one explored in the companion article on deploying applications with Kubernetes.

Nor do containers make a badly designed application well-behaved. A container with a memory leak still leaks; it simply leaks inside a namespace where a memory limit can kill it. Graceful shutdown on `SIGTERM`, readiness and liveness endpoints, structured logs to stdout, and configuration from the environment are application responsibilities that containers merely make more visible.

## The environmental ledger

Containers are often presented as inherently greener because they share a kernel and pack more workloads onto fewer machines than virtual machines. That can be true — higher density means fewer idle operating systems — but the ledger has other entries. Layer caching encourages frequent rebuilds; large base images consume registry storage and network transfer on every pull; every CI run spins up build environments whose electricity and cooling are real. Multi-stage builds, small Alpine or distroless bases, and thoughtful cache ordering are therefore environmental choices as much as engineering ones.

And efficiency gains can be swallowed by growth. Making it trivial to spin up a dozen containers tends to produce a dozen containers. The rebound effect familiar from energy economics shows up in infrastructure too: the easier deployment becomes, the more deployment there is.

## Evidence and uncertainty

Docker's early appeal was speed and developer ergonomics rather than formal proof of isolation; the OCI specifications later gave the ecosystem a portable, vendor-neutral foundation. Some claims commonly made for containers deserve qualification. Containers are not inherently more secure than virtual machines for untrusted multi-tenant workloads; they are not free of performance overhead, particularly for storage and cross-host networking; and a "reproducible" image is only as reproducible as its base image, its lockfile, and the network sources referenced during the build. Reproducible builds in the strict sense — byte-identical output from identical inputs — require additional discipline beyond a Dockerfile.

What containers reliably provide is a **contract**: a description of what an application needs to run, packaged in a form that can be versioned, reviewed, shared, and run again. That is why a modest Dockerfile has become one of the most durable artefacts in modern software development — and why the same habits of pinning, minimising, and documenting apply whether you build with Docker, Buildah, or Podman.
