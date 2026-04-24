package com.fittrack.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "goals", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"exerciseType", "period"})
})
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String exerciseType;

    @Column(nullable = false)
    private Integer targetDuration; // in minutes

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Period period;

    public enum Period {
        WEEKLY, MONTHLY
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getExerciseType() { return exerciseType; }
    public void setExerciseType(String exerciseType) { this.exerciseType = exerciseType; }

    public Integer getTargetDuration() { return targetDuration; }
    public void setTargetDuration(Integer targetDuration) { this.targetDuration = targetDuration; }

    public Period getPeriod() { return period; }
    public void setPeriod(Period period) { this.period = period; }
}
