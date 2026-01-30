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
  IonAvatar,
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonFab,
  IonFabButton,
  IonFooter,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../api';
import { arrowBackOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-tasklist',
  templateUrl: './tasklist.page.html',
  styleUrls: ['./tasklist.page.scss'],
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
    IonItem,
    IonAvatar,
    IonLabel,
    IonCardContent,
    IonButton,
    IonModal,
    IonButtons,
    IonInput,
    IonSelect,
    IonList,
    IonText,
    IonSelectOption,
    IonFooter,
    IonFab,
    IonFabButton,
    IonIcon,
    IonBadge,
    CommonModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule,
  ],
})
export class TasklistPage implements OnInit {
  ngOnInit() {}
  tasks: any[] = [];
  memberId: any;
  memberName: any;
  departments: any[] = [];
  selectedTask: any = null;
  addFormDisplay = false;
  editFormDisplay = false;
  addForm: FormGroup;
  editForm: FormGroup;
  form: any;
  // private apiService = inject(ApiService);

  constructor(
    private ApiService: ApiService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
  ) {
    this.memberId = this.route.snapshot.paramMap.get('memberId');
    this.memberName = this.route.snapshot.paramMap.get('memberName');
    this.selectTasks();
    this.addForm = this.fb.group(
      {
        name: ['', Validators.required],
        description: ['', Validators.required],
        priority: ['', Validators.required],
      },
      {},
    );
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      priority: ['', Validators.required],
    });
    addIcons({ arrowBackOutline });
  }

  selectTasks() {
    // 獲取成員數據
    this.ApiService.getTaskAPI(this.memberId).subscribe((result) => {
      this.tasks = result.result;
    });
  }

  onSubmit(formtype: string): void {
    let form = formtype == 'add' ? this.addForm : this.editForm;
    if (form.valid) {
      console.log('Form Submitted!', form.value);
      // 在這裡處理表單提交邏輯
      let task = form.value;
      if (formtype == 'add') {
        task.member_id = this.memberId;
        this.ApiService.addTaskAPI(task).subscribe((result) => {
          console.log(result);
          this.selectTasks();
          this.closeForm();
        });
      } else {
        task.id = this.selectedTask.id;
        task.member_id = this.memberId;
        if (task.departmentId) {
          task.departmentId = parseInt(task.departmentId);
        } else {
          task.departmentId = null;
        }
        this.ApiService.updateTaskAPI(task).subscribe((result) => {
          console.log(result);
          this.selectTasks();
          this.closeForm();
        });
      }
    } else {
      this.validateAllFormFields(form);
    }
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  resetForm(formtype: string): void {
    let form = formtype == 'add' ? this.addForm : this.editForm;
    form.reset(); // 重置表單
  }

  showAddForm(): void {
    this.addFormDisplay = true;
    this.form = this.addForm;
  }

  showEditForm(item: any): void {
    this.editFormDisplay = true;
    this.form = this.editForm;
    this.editForm.reset(); // 重置表單
    this.selectedTask = item;
    this.editForm.patchValue({
      name: item.name,
      description: item.description,
      priority: item.priority,
    });
  }

  closeForm(): void {
    this.resetForm('add');
    this.resetForm('edit');
    this.addFormDisplay = false;
    this.editFormDisplay = false;
    // this.form = null;
  }

  delete(taskid: number) {
    this.ApiService.deleteTaskAPI(taskid).subscribe((result) => {
      if (result.success) {
        this.selectTasks();
      }
    });
  }
}
