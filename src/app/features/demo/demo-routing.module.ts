import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { DemoListComponent } from './components/demo-list/demo-list.component';
import { DemoDetailComponent } from './components/demo-detail/demo-detail.component';

const routes: Routes = [
    {
        path: '',
        component: DemoListComponent
    },
    {
        path: 'detail/:id',
        component: DemoDetailComponent
    }
];

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports: [NativeScriptRouterModule]
})
export class DemoRoutingModule { }
