import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comment } from '../model/comment';
import { CommentCollection } from '../model/comment-collection';
import { CommentForm } from '../model/comment-form';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

  constructor(private http: HttpClient) { }

  // GET lista komentarzy dla posta
  getComments(postId: string): Observable<CommentCollection[]> {
    return this.http.get<CommentCollection[]>(`/api/posts/${postId}/comments`);
  }

  // GET pojedynczy komentarz
  getComment(postId: string, commentId: string): Observable<Comment> {
    return this.http.get<Comment>(`/api/posts/${postId}/comments/${commentId}`);
  }

  // POST (tworzenie nowego komentarza dla posta)
  postComment(postId: string, request: CommentForm): Observable<Comment> {
    return this.http.post<Comment>(`/api/posts/${postId}/comments`, request);
  }

  // PUT (aktualizacja istniejącego komentarza)
  putComment(postId: string, commentId: string, request: CommentForm): Observable<Comment> {
    return this.http.put<Comment>(`/api/posts/${postId}/comments/${commentId}`, request);
  }

  // DELETE
  deleteComment(postId: string, commentId: string): Observable<void> {
    return this.http.delete<void>(`/api/posts/${postId}/comments/${commentId}`);
  }
}
