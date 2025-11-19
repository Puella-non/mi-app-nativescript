import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { DemoRoutingModule } from './demo-routing.module';
import { DemoListComponent } from './components/demo-list/demo-list.component';
import { DemoDetailComponent } from './components/demo-detail/demo-detail.component';

@NgModule({
    imports: [
        CommonModule,
        NativeScriptCommonModule,
        DemoRoutingModule
    ],
    declarations: [
        DemoListComponent,
        DemoDetailComponent
    ]
})
export class DemoModule { }

