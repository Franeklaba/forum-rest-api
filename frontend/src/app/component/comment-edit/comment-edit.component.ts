import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommentForm } from '../../model/comment-form';
import { CommentService } from '../../service/comment.service';

@Component({
  selector: 'app-comment-edit',
  standalone: false,
  templateUrl: './comment-edit.component.html',
  styleUrl: './comment-edit.component.css'
})
export class CommentEditComponent implements OnInit {
  postId: string | undefined;
  commentId: string | undefined;
  comment: CommentForm | undefined;

  constructor(
    private commentService: CommentService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const postId = params['postId'];
      const commentId = params['commentId'];
      this.commentService.getComment(postId, commentId).subscribe(comment => {
        this.postId = postId;
        this.commentId = comment.commentId;
        this.comment = {
          authorName: comment.authorName,
          content: comment.content
        };
      });
    });
  }

  onSubmit(): void {
    if (this.postId && this.commentId && this.comment) {
      this.commentService.putComment(this.postId, this.commentId, this.comment).subscribe(() => {
        this.router.navigate(['/posts', this.postId]);
      });
    }
  }
}
