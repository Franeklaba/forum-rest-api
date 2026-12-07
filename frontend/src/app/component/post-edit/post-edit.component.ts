import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PostForm } from '../../model/post-form';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-post-edit',
  standalone: false,
  templateUrl: './post-edit.component.html',
  styleUrl: './post-edit.component.css'
})
export class PostEditComponent implements OnInit {
  postId: string | undefined;
  post: PostForm | undefined;

  constructor(
    private postService: PostService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['postId'];
      this.postService.getPost(id).subscribe(post => {
        this.postId = post.postId;
        this.post = {
          title: post.title,
          content: post.content
        };
      });
    });
  }

  onSubmit(): void {
    if (this.postId && this.post) {
      this.postService.putPost(this.postId, this.post).subscribe(() => {
        this.router.navigate(['/posts']);
      });
    }
  }
}
