import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { studentdata } from '../shared/student.module';
import { Api } from '../shared/api';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-student',
  imports: [CommonModule,FormsModule,ReactiveFormsModule,RouterLink,RouterLinkActive],
  templateUrl: './student.html',
  styleUrls: ['./student.css'],
})
export class Student implements OnInit{

showadd!:boolean;
showupdate!:boolean;
formvalue!:FormGroup;
studentmodelobj:studentdata=new studentdata();
allstudentdata:any;


constructor(private formBuilder:FormBuilder,private api:Api){}


add(){
this.showadd=true;
this.showupdate=false;
}
edit(data:any){
    this.showupdate=true;
    this.showadd=false;
    this.studentmodelobj.id = Number(data.id);
    this.formvalue.controls['name'].setValue(data.name);
    this.formvalue.controls['email'].setValue(data.email);
    this.formvalue.controls['mobile'].setValue(data.mobile);
    this.formvalue.controls['city'].setValue(data.city);
  }
//update on edit
update(){
   if (!this.studentmodelobj.id) {
    alert("Invalid student ID");
    return;
  }

  this.studentmodelobj.name=this.formvalue.value.name;
  this.studentmodelobj.email=this.formvalue.value.email;
  this.studentmodelobj.mobile=this.formvalue.value.mobile;
  this.studentmodelobj.city=this.formvalue.value.city;

  this.api.updatestudent(this.studentmodelobj,this.studentmodelobj.id).subscribe(
    res=>{
      this.formvalue.reset();
      this.getdata();
      alert("Record updated successfully");
    },
    err=>{ 
      alert("something went wrong!")
    }
  )
  
}





ngOnInit(): void {
  this.formvalue=this.formBuilder.group({
    name:['',Validators.required],
    email:['',Validators.required],
    mobile:['',Validators.required],
    city:['',Validators.required]
  })

  this.getdata();
 //to get after adding data to the table
}



addstudent(){
  this.studentmodelobj.name=this.formvalue.value.name;
  this.studentmodelobj.email=this.formvalue.value.email;
  this.studentmodelobj.mobile=this.formvalue.value.mobile;
  this.studentmodelobj.city=this.formvalue.value.city;

  this.api.poststudent(this.studentmodelobj).subscribe( 
    res=>{ 
           console.log(res);
           this.formvalue.reset();
           this.getdata();  //to not get refresh after adding data to the table
           alert("record added successfully");

             // ✅ CLOSE MODAL
            // const modalElement = document.getElementById('exampleModal');
            // if (modalElement) {
            //   const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
            //   modal?.hide();
            // }

         },
    err =>{
           alert("something went wrong!!!")
          }
  )

}



//get data
getdata(){
    this.api.getstudent().subscribe(
      res =>{
        this.allstudentdata = res.sort((a:any,b:any)=> Number(a.id) - Number(b.id));
      }
    )
  }


deletestudent(data:any){
    if(confirm("Are you sure to delete?"))
      this.api.deletestudent(Number(data.id)).subscribe(
        ( res=>{
          alert("record deleted successfully");
          this.getdata();
        }

        )
      )
  }




}
