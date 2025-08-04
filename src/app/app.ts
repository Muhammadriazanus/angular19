import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadDepartment } from './store/action';
import { selectDepartmentState } from './store/selector';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  implements OnInit {
  protected readonly title = signal('store');
  private store = inject(Store);
  departments$ = this.store.select(selectDepartmentState);
  ngOnInit(): void {
   this.store.dispatch(loadDepartment())
  }
}
