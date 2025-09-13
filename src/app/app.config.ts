import { ApplicationConfig, provideZoneChangeDetection,ErrorHandler } from '@angular/core';
import { provideRouter } from '@angular/router';
import { CustomerrorserviceService } from './customerrorservice.service';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes),{provide:ErrorHandler,useClass:CustomerrorserviceService}]
};
