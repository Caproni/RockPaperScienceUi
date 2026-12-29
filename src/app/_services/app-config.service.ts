import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { AppConfig } from 'src/app/_models/common/app-config';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private readonly http = inject(HttpClient);
  private config: AppConfig = { apiUrl: environment.apiUrl };

  get apiUrl(): string {
    return this.config.apiUrl;
  }

  async load(): Promise<void> {
    try {
      const loaded = await firstValueFrom(this.http.get<Partial<AppConfig>>('/config.json'));
      if (loaded.apiUrl) {
        this.config = { apiUrl: loaded.apiUrl };
      }
    } catch {
      // Keep the build-time environment default when no runtime config is served.
    }
  }
}
