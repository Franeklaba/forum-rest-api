import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // 1. Do zapytań REST
import { FormsModule } from '@angular/forms';             // 2. Do [(ngModel)] w formularzach

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PostListComponent } from './component/post-list/post-list.component';
import { PostAddComponent } from './component/post-add/post-add.component';
import { PostEditComponent } from './component/post-edit/post-edit.component';
import { PostDetailComponent } from './component/post-detail/post-detail.component';
import { CommentAddComponent } from './component/comment-add/comment-add.component';
import { CommentEditComponent } from './component/comment-edit/comment-edit.component';
import { CommentDetailComponent } from './component/comment-detail/comment-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    PostListComponent,
    PostAddComponent,
    PostEditComponent,
    PostDetailComponent,
    CommentAddComponent,
    CommentEditComponent,
    CommentDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
