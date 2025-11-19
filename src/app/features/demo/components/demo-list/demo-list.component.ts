import { Component } from '@angular/core';

@Component({
    selector: 'demo-list',
    templateUrl: './demo-list.component.html',
})
export class DemoListComponent {
    items = ['Item 1', 'Item 2', 'Item 3'];
}
