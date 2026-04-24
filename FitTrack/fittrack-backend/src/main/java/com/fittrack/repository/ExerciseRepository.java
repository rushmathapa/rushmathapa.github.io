package com.fittrack.repository;

import com.fittrack.entity.Exercise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ExerciseRepository extends JpaRepository<Exercise, Long> {

    List<Exercise> findByDateBetweenOrderByDateDesc(LocalDate start, LocalDate end);

    List<Exercise> findAllByOrderByDateDesc();

    @Query("SELECT e FROM Exercise e WHERE e.exerciseType = :type AND e.date BETWEEN :start AND :end")
    List<Exercise> findByTypeAndDateRange(
        @Param("type") String type,
        @Param("start") LocalDate start,
        @Param("end") LocalDate end
    );

    @Query("SELECT COALESCE(SUM(e.duration), 0) FROM Exercise e WHERE e.date BETWEEN :start AND :end")
    Integer sumDurationBetween(@Param("start") LocalDate start, @Param("end") LocalDate end);

    @Query("SELECT COALESCE(SUM(e.duration), 0) FROM Exercise e WHERE e.exerciseType = :type AND e.date BETWEEN :start AND :end")
    Integer sumDurationByTypeAndDateRange(
        @Param("type") String type,
        @Param("start") LocalDate start,
        @Param("end") LocalDate end
    );
}
