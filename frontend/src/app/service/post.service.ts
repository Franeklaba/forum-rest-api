import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../model/post';
import { PostCollection } from '../model/post-collection';
import { PostForm } from '../model/post-form';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private http: HttpClient) { }

  // GET lista
  getPosts(): Observable<PostCollection[]> {
    return this.http.get<PostCollection[]>('/api/posts');
  }

  // GET pojedynczy obiekt
  getPost(postId: string): Observable<Post> {
    return this.http.get<Post>(`/api/posts/${postId}`);
  }

  // POST (tworzenie nowego posta)
  postPost(request: PostForm): Observable<Post> {
    return this.http.post<Post>('/api/posts', request);
  }

  // PUT (aktualizacja istniejącego posta)
  putPost(postId: string, request: PostForm): Observable<Post> {
    return this.http.put<Post>(`/api/posts/${postId}`, request);
  }

  // DELETE
  deletePost(postId: string): Observable<void> {
    return this.http.delete<void>(`/api/posts/${postId}`);
  }
}
