package com.fittrack.service;

import com.fittrack.dto.ExerciseRequest;
import com.fittrack.dto.TotalsResponse;
import com.fittrack.entity.Exercise;
import com.fittrack.repository.ExerciseRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ExerciseService {

    private final ExerciseRepository exerciseRepo;

    public ExerciseService(ExerciseRepository exerciseRepo) {
        this.exerciseRepo = exerciseRepo;
    }

    public Exercise logExercise(ExerciseRequest req) {
        Exercise e = new Exercise();
        e.setDate(req.getDate());
        e.setExerciseType(req.getExerciseType());
        e.setDuration(req.getDuration());
        e.setNotes(req.getNotes());
        return exerciseRepo.save(e);
    }

    public List<Exercise> getAllExercises() {
        return exerciseRepo.findAllByOrderByDateDesc();
    }

    public Exercise getExerciseById(Long id) {
        return exerciseRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Exercise not found: " + id));
    }

    public void deleteExercise(Long id) {
        exerciseRepo.deleteById(id);
    }

    public TotalsResponse getWeeklyTotals() {
        LocalDate end = LocalDate.now();
        LocalDate start = end.minusDays(6);
        return buildTotals(start, end, "WEEKLY");
    }

    public TotalsResponse getMonthlyTotals() {
        LocalDate now = LocalDate.now();
        LocalDate start = now.with(TemporalAdjusters.firstDayOfMonth());
        LocalDate end = now.with(TemporalAdjusters.lastDayOfMonth());
        return buildTotals(start, end, "MONTHLY");
    }

    private TotalsResponse buildTotals(LocalDate start, LocalDate end, String period) {
        List<Exercise> exercises = exerciseRepo.findByDateBetweenOrderByDateDesc(start, end);
        int totalDuration = exercises.stream().mapToInt(Exercise::getDuration).sum();
        int sessionCount = exercises.size();

        Map<String, Integer> byType = exercises.stream()
            .collect(Collectors.groupingBy(Exercise::getExerciseType,
                Collectors.summingInt(Exercise::getDuration)));

        TotalsResponse response = new TotalsResponse();
        response.setPeriod(period);
        response.setStartDate(start);
        response.setEndDate(end);
        response.setTotalDuration(totalDuration);
        response.setSessionCount(sessionCount);
        response.setByExerciseType(byType);
        response.setExercises(exercises);
        return response;
    }

    public int getAchievedDuration(String exerciseType, String period) {
        LocalDate end = LocalDate.now();
        LocalDate start;
        if ("MONTHLY".equalsIgnoreCase(period)) {
            start = end.with(TemporalAdjusters.firstDayOfMonth());
        } else {
            start = end.minusDays(6);
        }
        Integer sum = exerciseRepo.sumDurationByTypeAndDateRange(exerciseType, start, end);
        return sum != null ? sum : 0;
    }
}
