import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { Sagaconnection } from './sagaconnection';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, distinctUntilChanged, tap, switchMap, filter, catchError, of } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly router = inject(Router);
  private readonly saga   = inject(Sagaconnection);

  // Estado UI
  readonly loadingMenu = signal(false);
  readonly menuError   = signal<string | null>(null);
  readonly usuLogin    = signal('');

  // ID inicial desde el snapshot del Router (seguro en SSR/zoneless)
  private readonly initialIdFromSnapshot =
    (this.router.routerState.snapshot.root.queryParamMap.get('ID') ?? '')
      .trim().replace(/\/+$/, '');

  // Cambios de ID desde query params (incluye el inicial vía snapshot)
  private readonly id$ = this.router.routerState.root.queryParamMap.pipe(
    map(pm => (pm.get('ID') ?? this.initialIdFromSnapshot).trim().replace(/\/+$/, '')),
    distinctUntilChanged()
  );

  // Menú como signal (sin subscribe manual)
  readonly menu = toSignal(
    this.id$.pipe(
      tap(id => {
        this.loadingMenu.set(!!id);
        //this.menuError.set(id ? null : 'Falta parámetro ID en la URL.');
      }),
      filter(id => !!id),

      switchMap(id =>
        this.saga.getSession(id).pipe(
          tap((resp: any) => this.usuLogin.set(resp?.usu_login ?? '')),
          switchMap(() => this.saga.getMenu()),
          map((list: any) => Array.isArray(list) ? list : (list ? [list] : [])),
          tap(() => this.loadingMenu.set(false)),
          catchError(err => {
            console.error('session/menu error', err);
            this.menuError.set('No fue posible cargar sesión/menú.');
            this.loadingMenu.set(false);
            return of([] as any[]);
          })
        )
      )
    ),
    { initialValue: [] as any[] }
  );
}