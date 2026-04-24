package com.fittrack.dto;

import com.fittrack.entity.Goal;

public class GoalProgressResponse {
    private Goal goal;
    private int achievedDuration;
    private int remainingDuration;
    private double percentage;
    private boolean achieved;

    public Goal getGoal() { return goal; }
    public void setGoal(Goal goal) { this.goal = goal; }

    public int getAchievedDuration() { return achievedDuration; }
    public void setAchievedDuration(int achievedDuration) { this.achievedDuration = achievedDuration; }

    public int getRemainingDuration() { return remainingDuration; }
    public void setRemainingDuration(int remainingDuration) { this.remainingDuration = remainingDuration; }

    public double getPercentage() { return percentage; }
    public void setPercentage(double percentage) { this.percentage = percentage; }

    public boolean isAchieved() { return achieved; }
    public void setAchieved(boolean achieved) { this.achieved = achieved; }
}
