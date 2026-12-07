import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PostForm } from '../../model/post-form';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-post-add',
  standalone: false,
  templateUrl: './post-add.component.html',
  styleUrl: './post-add.component.css'
})
export class PostAddComponent {
  post: PostForm = {
    title: '',
    content: ''
  };

  constructor(
    private postService: PostService,
    private router: Router
  ) { }

  onSubmit(): void {
    this.postService.postPost(this.post).subscribe(() => {
      this.router.navigate(['/posts']);
    });
  }
}
