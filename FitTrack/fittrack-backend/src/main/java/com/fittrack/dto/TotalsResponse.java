package com.fittrack.dto;

import com.fittrack.entity.Exercise;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class TotalsResponse {
    private String period;
    private LocalDate startDate;
    private LocalDate endDate;
    private int totalDuration;
    private int sessionCount;
    private Map<String, Integer> byExerciseType;
    private List<Exercise> exercises;

    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }

    public int getTotalDuration() { return totalDuration; }
    public void setTotalDuration(int totalDuration) { this.totalDuration = totalDuration; }

    public int getSessionCount() { return sessionCount; }
    public void setSessionCount(int sessionCount) { this.sessionCount = sessionCount; }

    public Map<String, Integer> getByExerciseType() { return byExerciseType; }
    public void setByExerciseType(Map<String, Integer> byExerciseType) { this.byExerciseType = byExerciseType; }

    public List<Exercise> getExercises() { return exercises; }
    public void setExercises(List<Exercise> exercises) { this.exercises = exercises; }
}
