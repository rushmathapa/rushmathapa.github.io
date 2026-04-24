package com.fittrack.service;

import com.fittrack.dto.GoalProgressResponse;
import com.fittrack.dto.GoalRequest;
import com.fittrack.entity.Goal;
import com.fittrack.repository.GoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GoalService {

    private final GoalRepository goalRepo;
    private final ExerciseService exerciseService;

    public GoalService(GoalRepository goalRepo, ExerciseService exerciseService) {
        this.goalRepo = goalRepo;
        this.exerciseService = exerciseService;
    }

    public Goal saveGoal(GoalRequest req) {
        Goal.Period period = Goal.Period.valueOf(req.getPeriod().toUpperCase());
        Optional<Goal> existing = goalRepo.findByExerciseTypeAndPeriod(req.getExerciseType(), period);

        Goal goal = existing.orElse(new Goal());
        goal.setExerciseType(req.getExerciseType());
        goal.setTargetDuration(req.getTargetDuration());
        goal.setPeriod(period);
        return goalRepo.save(goal);
    }

    public List<Goal> getAllGoals() {
        return goalRepo.findAll();
    }

    public void deleteGoal(Long id) {
        goalRepo.deleteById(id);
    }

    public GoalProgressResponse getGoalProgress(Long goalId) {
        Goal goal = goalRepo.findById(goalId)
            .orElseThrow(() -> new RuntimeException("Goal not found: " + goalId));

        int achieved = exerciseService.getAchievedDuration(goal.getExerciseType(), goal.getPeriod().name());
        int remaining = Math.max(0, goal.getTargetDuration() - achieved);
        double percentage = goal.getTargetDuration() > 0
            ? (double) achieved / goal.getTargetDuration() * 100 : 0;

        GoalProgressResponse resp = new GoalProgressResponse();
        resp.setGoal(goal);
        resp.setAchievedDuration(achieved);
        resp.setRemainingDuration(remaining);
        resp.setPercentage(Math.min(100.0, percentage));
        resp.setAchieved(achieved >= goal.getTargetDuration());
        return resp;
    }
}
