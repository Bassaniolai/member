import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonModal,
  IonInput,
  IonList,
  IonSelect,
  IonSelectOption,
  IonCard,
  IonCardHeader,
  IonAvatar,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonText,
  IonButton,
  IonButtons,
  IonIcon,
  IonFooter,
} from '@ionic/angular/standalone';
import { ApiService } from '../api';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-memberlist',
  templateUrl: './member.page.html',
  styleUrls: ['./member.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonAvatar,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonText,
    IonButton,
    IonButtons,
    IonIcon,
    IonModal,
    IonInput,
    IonList,
    IonSelect,
    IonSelectOption,
    IonFooter,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
  ],
})
export class MemberlistPage implements OnInit {
  members: any[] = [];
  departments: any[] = [];
  addFormDisplay = false;
  editFormDisplay = false;
  addForm: FormGroup;
  editForm: FormGroup;
  selectedMember: any;

  ngOnInit() {}

  constructor(
    private ApiService: ApiService,
    private fb: FormBuilder,
  ) {
    this.selectMember();
    this.selectDepartment();
    this.addForm = this.fb.group({
      name: ['', Validators.required],
      jobTitle: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      departmentId: ['', Validators.required],
    });
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      jobTitle: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      departmentId: ['', Validators.required],
    });
  }

  onSubmit(type: string): void {
    if (type == 'add') {
      const member = this.addForm.value;
      console.log(member);
      if (this.addForm.valid) {
        console.log('Form Submitted!', this.addForm.value);
        this.ApiService.addMemberAPI(member).subscribe((result) => {
          if (result.success) {
            this.selectMember();
            this.closeForm();
          }
        });
      } else {
        this.validateAllFormFields(this.addForm);
      }
    } else {
      const member = this.editForm.value;
      member.id = this.selectedMember.id;
      console.log(member);
      if (this.editForm.valid) {
        console.log('Form Submitted!', this.editForm.value);
        this.ApiService.updateMemberAPI(member).subscribe((result) => {
          if (result.success) {
            this.selectMember();
            this.closeForm();
          }
        });
      } else {
        this.validateAllFormFields(this.editForm);
      }
    }
  }

  validateAllFormFields(formGroup: FormGroup) {
    console.log(formGroup.controls);
    let keys = Object.keys(formGroup.controls); //["name", "jobTitle", "email", "phone"]
    keys.forEach((field) => {
      const control = formGroup.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  resetForm(type: string): void {
    if (type == 'add') {
      this.addForm.reset(); // 重置表單
    } else {
      this.editForm.reset();
    }
  }

  showForm(member: any): void {
    if (!member) {
      this.addFormDisplay = true;
    } else {
      //patch data into the form
      this.selectedMember = member;
      this.editForm.patchValue({
        name: member.name,
        jobTitle: member.jobTitle,
        email: member.email,
        phone: member.phone,
        departmentId: member.departmentId,
      });
      this.editFormDisplay = true;
    }
  }

  closeForm(): void {
    this.resetForm('add');
    this.resetForm('edit');
    this.addFormDisplay = false;
    this.editFormDisplay = false;
  }

  // API Call
  selectMember() {
    this.ApiService.getMemberAPI().subscribe((result) => {
      this.members = result.result;
    });
  }
  deleteMember(id: any) {
    this.ApiService.deleteMemberAPI(id).subscribe((result) => {
      if (result.success) {
        this.selectMember();
      }
    });
  }
  selectDepartment() {
    this.ApiService.getDepartmentAPI().subscribe((result) => {
      this.departments = result.result;
    });
  }
}
