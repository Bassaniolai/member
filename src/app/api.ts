import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost/bassanio';

  constructor(private http: HttpClient) {}

  // 獲取成員
  getMemberAPI(): Observable<any> {
    const apiUrl = `${this.baseUrl}/member_select.php`;
    return this.http.get<any>(apiUrl).pipe(catchError(this.handleError));
  }

  // 添加成員
  addMemberAPI(memberObject: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/member_add.php`;
    return this.http
      .post<any>(apiUrl, memberObject, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      })
      .pipe(catchError(this.handleError));
  }

  // 添加成員
  updateMemberAPI(memberObject: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/member_update.php`;
    return this.http
      .put<any>(apiUrl, memberObject, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      })
      .pipe(catchError(this.handleError));
  }

  deleteMemberAPI(id: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/member_delete.php?id=${id}`;
    return this.http.delete<any>(apiUrl).pipe(catchError(this.handleError));
  }

  // 獲取成員
  getDepartmentAPI(): Observable<any> {
    const apiUrl = `${this.baseUrl}/department_select.php`;
    return this.http.get<any>(apiUrl).pipe(catchError(this.handleError));
  }

  // 獲取Task
  getTaskAPI(member_id: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/task_select.php?member_id=${member_id}`;
    return this.http.get<any>(apiUrl).pipe(catchError(this.handleError));
  }

  // 添加Task
  addTaskAPI(taskObject: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/task_add.php`;
    return this.http
      .post<any>(apiUrl, taskObject, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      })
      .pipe(catchError(this.handleError));
  }

  // 添加成員
  updateTaskAPI(taskObject: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/task_update.php`;
    return this.http
      .put<any>(apiUrl, taskObject, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      })
      .pipe(catchError(this.handleError));
  }

  deleteTaskAPI(id: any): Observable<any> {
    const apiUrl = `${this.baseUrl}/task_delete.php?id=${id}`;
    return this.http.delete<any>(apiUrl).pipe(catchError(this.handleError));
  }

  // 錯誤處理
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(error);
  }
  loginAPI(email: any, password: any): Observable<any> {
    const loginObject = {
      email: email,
      password: password,
    };
    const apiUrl = `${this.baseUrl}/member_login.php`;
    return this.http
      .post<any>(apiUrl, loginObject, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      })
      .pipe(catchError(this.handleError));
  }

  // 添加登錄
  registerAPI(
    name: string,
    email: string,
    password: string,
    checkpassword: string,
  ): Observable<any> {
    const registerObject = {
      name: name,
      email: email,
      password: password,
      checkpassword: checkpassword,
    };
    const apiUrl = `${this.baseUrl}/member_register.php`;
    return this.http
      .post<any>(apiUrl, registerObject, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      })
      .pipe(catchError(this.handleError));
  }
}
