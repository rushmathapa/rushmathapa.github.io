package com.fittrack.dto;

public class GoalRequest {
    private String exerciseType;
    private Integer targetDuration;
    private String period; // "WEEKLY" or "MONTHLY"

    public String getExerciseType() { return exerciseType; }
    public void setExerciseType(String exerciseType) { this.exerciseType = exerciseType; }

    public Integer getTargetDuration() { return targetDuration; }
    public void setTargetDuration(Integer targetDuration) { this.targetDuration = targetDuration; }

    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
}
