package com.fittrack.controller;

import com.fittrack.dto.ExerciseRequest;
import com.fittrack.dto.TotalsResponse;
import com.fittrack.entity.Exercise;
import com.fittrack.service.ExerciseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exercises")
@CrossOrigin(origins = "*")
public class ExerciseController {

    private final ExerciseService exerciseService;

    public ExerciseController(ExerciseService exerciseService) {
        this.exerciseService = exerciseService;
    }

    /**
     * POST /api/exercises
     * Log a new exercise session
     */
    @PostMapping
    public ResponseEntity<Exercise> logExercise(@RequestBody ExerciseRequest req) {
        Exercise saved = exerciseService.logExercise(req);
        return ResponseEntity.ok(saved);
    }

    /**
     * GET /api/exercises
     * Get all exercise logs (most recent first)
     */
    @GetMapping
    public ResponseEntity<List<Exercise>> getAllExercises() {
        return ResponseEntity.ok(exerciseService.getAllExercises());
    }

    /**
     * GET /api/exercises/{id}
     * Get a specific exercise by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Exercise> getExercise(@PathVariable Long id) {
        return ResponseEntity.ok(exerciseService.getExerciseById(id));
    }

    /**
     * DELETE /api/exercises/{id}
     * Delete an exercise log
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExercise(@PathVariable Long id) {
        exerciseService.deleteExercise(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * GET /api/exercises/totals/weekly
     * Get totals for the last 7 days
     */
    @GetMapping("/totals/weekly")
    public ResponseEntity<TotalsResponse> getWeeklyTotals() {
        return ResponseEntity.ok(exerciseService.getWeeklyTotals());
    }

    /**
     * GET /api/exercises/totals/monthly
     * Get totals for the current calendar month
     */
    @GetMapping("/totals/monthly")
    public ResponseEntity<TotalsResponse> getMonthlyTotals() {
        return ResponseEntity.ok(exerciseService.getMonthlyTotals());
    }
}
