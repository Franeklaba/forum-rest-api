import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PostListComponent } from './component/post-list/post-list.component';
import { PostAddComponent } from './component/post-add/post-add.component';
import { PostEditComponent } from './component/post-edit/post-edit.component';
import { PostDetailComponent } from './component/post-detail/post-detail.component';
import { CommentAddComponent } from './component/comment-add/comment-add.component';
import { CommentEditComponent } from './component/comment-edit/comment-edit.component';
import { CommentDetailComponent } from './component/comment-detail/comment-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/posts', pathMatch: 'full' },

  { path: 'posts', component: PostListComponent },
  { path: 'posts/new', component: PostAddComponent },
  { path: 'posts/:postId/edit', component: PostEditComponent },
  { path: 'posts/:postId', component: PostDetailComponent },

  { path: 'posts/:postId/comments/new', component: CommentAddComponent },
  { path: 'posts/:postId/comments/:commentId/edit', component: CommentEditComponent },
  { path: 'posts/:postId/comments/:commentId', component: CommentDetailComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
