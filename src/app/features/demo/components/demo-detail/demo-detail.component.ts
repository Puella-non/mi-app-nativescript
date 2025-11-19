import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'demo-detail',
    templateUrl: './demo-detail.component.html',
})
export class DemoDetailComponent {
    id: string;

    constructor(private route: ActivatedRoute) {
        this.id = this.route.snapshot.params['id'];
    }
}

