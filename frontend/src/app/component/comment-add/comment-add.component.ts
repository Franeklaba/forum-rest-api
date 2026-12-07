import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommentForm } from '../../model/comment-form';
import { CommentService } from '../../service/comment.service';

@Component({
  selector: 'app-comment-add',
  standalone: false,
  templateUrl: './comment-add.component.html',
  styleUrl: './comment-add.component.css'
})
export class CommentAddComponent implements OnInit {
  postId: string | undefined;
  comment: CommentForm = {
    authorName: '',
    content: ''
  };

  constructor(
    private commentService: CommentService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.postId = params['postId'];
    });
  }

  onSubmit(): void {
    if (this.postId) {
      this.commentService.postComment(this.postId, this.comment).subscribe(() => {
        this.router.navigate(['/posts', this.postId]);
      });
    }
  }
}
