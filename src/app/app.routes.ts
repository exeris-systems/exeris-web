import type { Routes } from '@angular/router';
import { notFoundRoutes, viewRoutes } from './generated/view.routes';

/** One route per authored view and the not-found fallback, as the generator emits them. */
export const routes: Routes = [...viewRoutes, ...notFoundRoutes];
