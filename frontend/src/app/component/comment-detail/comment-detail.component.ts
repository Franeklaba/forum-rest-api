import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Comment } from '../../model/comment';
import { CommentService } from '../../service/comment.service';

@Component({
  selector: 'app-comment-detail',
  standalone: false,
  templateUrl: './comment-detail.component.html',
  styleUrl: './comment-detail.component.css'
})
export class CommentDetailComponent implements OnInit {
  postId: string | undefined;
  comment: Comment | undefined;

  constructor(
    private commentService: CommentService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const postId = params['postId'];
      const commentId = params['commentId'];
      this.postId = postId;
      this.commentService.getComment(postId, commentId).subscribe(comment => {
        this.comment = comment;
      });
    });
  }
}
