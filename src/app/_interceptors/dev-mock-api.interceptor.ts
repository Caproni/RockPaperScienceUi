import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';

import { ApiResponse } from 'src/app/_models/common/api-response';
import { Blog } from 'src/app/_models/blog/blog';
import { sampleBlogs } from 'src/app/_data/sample-blogs';
import { environment } from 'src/environments/environment';

// Development-only in-memory API backed by the Markdown essays in posts/.
// Kept out of production bundles via the conditional provider in main.ts.
let devBlogs: Blog[] = [...sampleBlogs];

export const devMockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const prefix = `${environment.apiUrl}/`;
  if (!req.url.startsWith(prefix)) {
    return next(req);
  }

  const endpoint = req.url.slice(prefix.length).split('?')[0];
  const ok = <T>(content: T) =>
    of(
      new HttpResponse<ApiResponse<T>>({
        status: 200,
        body: { success: true, message: 'ok', content, exceptions: [] }
      })
    ).pipe(delay(150));

  switch (`${req.method} ${endpoint}`) {
    case 'GET readBlog':
      return ok<Blog[]>([...devBlogs]);
    case 'POST createBlog': {
      const blog = req.body as Blog;
      devBlogs = [...devBlogs, { ...blog, id: blog.id || `blog-${devBlogs.length + 1}` }];
      return ok<Blog>(devBlogs[devBlogs.length - 1]);
    }
    case 'PATCH updateBlog': {
      const id = req.params.get('blog_id');
      devBlogs = devBlogs.map((blog) => (blog.id === id ? { ...blog, ...(req.body as Partial<Blog>) } : blog));
      return ok<Blog | null>(devBlogs.find((blog) => blog.id === id) ?? null);
    }
    case 'DELETE deleteBlog': {
      const id = req.params.get('blog_id');
      devBlogs = devBlogs.filter((blog) => blog.id !== id);
      return ok<boolean>(true);
    }
    default:
      return next(req);
  }
};
