import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LucidePencil, LucideX, LucidePlus } from '@lucide/angular';

@Component({
  selector: 'app-root',
  imports: [LucidePencil, LucideX, LucidePlus],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('v21-ismi');
}
