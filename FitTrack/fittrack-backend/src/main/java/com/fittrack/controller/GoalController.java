package com.fittrack.controller;

import com.fittrack.dto.GoalProgressResponse;
import com.fittrack.dto.GoalRequest;
import com.fittrack.entity.Goal;
import com.fittrack.service.GoalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "*")
public class GoalController {

    private final GoalService goalService;

    public GoalController(GoalService goalService) {
        this.goalService = goalService;
    }

    /**
     * POST /api/goals
     * Create or update a goal (upsert by exerciseType + period)
     */
    @PostMapping
    public ResponseEntity<Goal> saveGoal(@RequestBody GoalRequest req) {
        Goal saved = goalService.saveGoal(req);
        return ResponseEntity.ok(saved);
    }

    /**
     * GET /api/goals
     * Get all goals
     */
    @GetMapping
    public ResponseEntity<List<Goal>> getAllGoals() {
        return ResponseEntity.ok(goalService.getAllGoals());
    }

    /**
     * DELETE /api/goals/{id}
     * Delete a goal
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGoal(@PathVariable Long id) {
        goalService.deleteGoal(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * GET /api/goals/{id}/progress
     * Get current progress toward a specific goal
     * Returns: achieved, remaining, percentage, isAchieved
     */
    @GetMapping("/{id}/progress")
    public ResponseEntity<GoalProgressResponse> getGoalProgress(@PathVariable Long id) {
        return ResponseEntity.ok(goalService.getGoalProgress(id));
    }
}
