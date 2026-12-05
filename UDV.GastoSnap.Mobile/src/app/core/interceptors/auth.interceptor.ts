import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { HttpInterceptorFn } from '@angular/common/http';
import { StorageService } from '../services/storage.service';
import { environment } from '../../../environments/environment';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const storage = inject(StorageService);

  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  return from(storage.getAccessToken()).pipe(
    switchMap((token) => {
      const authReq = token
        ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
        : req;
      return next(authReq);
    }),
  );
};
