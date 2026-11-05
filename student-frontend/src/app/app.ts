
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App implements OnInit {

  studentName = '';
  grade = 0;
  showGrade = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<{ name: string; grade: number }>(
      'http://localhost:8080/api/database'
    ).subscribe(data => {
      this.studentName = data.name;
      this.grade = data.grade;
    });
  }

  toggleGrade() {
    this.showGrade = !this.showGrade;
  }

  getStatus() {
    return this.grade >= 60 ? 'Passed' : 'Failed';
  }

  increaseGrade() {
    this.grade = Math.min(this.grade + 5, 100);
  }
}
