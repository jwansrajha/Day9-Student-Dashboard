package com.example.studentbackend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StudentController {

    @GetMapping("/api/student")
    public Student getStudent() {
        return new Student(1, "Jwan", 90);
    }

    public record Student(int id, String name, int grade) {
    }
}