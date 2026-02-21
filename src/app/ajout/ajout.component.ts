import { Component } from '@angular/core';

@Component({
    selector: 'app-ajout',
    template: '<h2>Ajout Page (Admin only)</h2><p>This is a protected admin page.</p>',
    styles: ['h2 { color: #667eea; }']
})
export class AjoutComponent { }
