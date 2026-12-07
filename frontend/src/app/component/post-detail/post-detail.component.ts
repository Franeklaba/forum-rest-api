import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from '../../model/post';
import { CommentCollection } from '../../model/comment-collection';
import { PostService } from '../../service/post.service';
import { CommentService } from '../../service/comment.service';

@Component({
  selector: 'app-post-detail',
  standalone: false,
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.css'
})
export class PostDetailComponent implements OnInit {
  post: Post | undefined;
  comments: CommentCollection[] = [];

  constructor(
    private postService: PostService,
    private commentService: CommentService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const postId = params['postId'];
      this.postService.getPost(postId).subscribe(post => {
        this.post = post;
      });
      this.loadComments(postId);
    });
  }

  loadComments(postId: string): void {
    this.commentService.getComments(postId).subscribe(comments => {
      this.comments = comments;
    });
  }

  onDeleteComment(comment: CommentCollection): void {
    if (this.post) {
      const postId = this.post.postId;
      this.commentService.deleteComment(postId, comment.commentId).subscribe(() => {
        this.loadComments(postId);
      });
    }
  }
}
