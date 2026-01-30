import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemberlistPage } from './member.page';

describe('MemberPage', () => {
  let component: MemberlistPage;
  let fixture: ComponentFixture<MemberlistPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MemberlistPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
