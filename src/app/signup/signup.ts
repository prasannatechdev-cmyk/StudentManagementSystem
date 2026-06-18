// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormControlName, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

import { CommonModule } from "@angular/common"
import { HttpClient } from "@angular/common/http"
import { Component,OnInit } from "@angular/core"
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms"
import { Router, RouterLinkActive } from "@angular/router"

@Component({
  selector: 'app-signup',
  imports: [CommonModule,FormsModule,ReactiveFormsModule,RouterLinkActive],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup implements OnInit {

  signupform!: FormGroup

  constructor(private formBuilder: FormBuilder, private http:HttpClient,private router:Router) { }

  ngOnInit(): void {
    this.signupform = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      mobile: ['', Validators.required],
      password: ['', Validators.required],

    })
  }

  //creation
  signup(){
    this.http.post<any>("http://localhost:3000/signup",this.signupform.value).subscribe(
      res=>{
        alert("student registered successfully")
        this.signupform.reset();
        this.router.navigate(['login'])
      },
      err=>{
        alert("something went wrong!")
      }
    )
  }


















}
