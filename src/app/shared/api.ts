import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  
  // ------------service file----------

  constructor(private http:HttpClient){}



  //create by post(Add new user)

  poststudent(data:any){
    return this.http.post<any>("http://localhost:3000/posts",data)
    .pipe(
       map((res:any)=>{
            return res;
            })
    )
  }


  //get(Get user list)

  getstudent(){
    return this.http.get<any>("http://localhost:3000/posts")
    .pipe(
       map((res:any)=>{
            return res;
            })
    )
  }

  //update(Update user)

  updatestudent(data:any,id:number){
    return this.http.put<any>(`http://localhost:3000/posts/${id}`,data)
    .pipe(
       map((res:any)=>{
            return res;
            })
    )
  }


  //delete(Delete user)
  deletestudent(id:number){
    return this.http.delete<any>(`http://localhost:3000/posts/${id}`)
    .pipe(
       map((res:any)=>{
            return res;
            })
    )
  }

}
