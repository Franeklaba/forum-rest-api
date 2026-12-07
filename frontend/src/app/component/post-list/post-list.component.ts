import { Component, OnInit } from '@angular/core';
import { PostCollection } from '../../model/post-collection';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-post-list',
  standalone: false,
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css'
})
export class PostListComponent implements OnInit {
  posts: PostCollection[] = [];

  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.postService.getPosts().subscribe(posts => {
      this.posts = posts;
    });
  }

  onDelete(post: PostCollection): void {
    this.postService.deletePost(post.postId).subscribe(() => {
      this.loadPosts();
    });
  }
}
