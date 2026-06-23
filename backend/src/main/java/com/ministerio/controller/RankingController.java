package com.ministerio.controller;

import com.ministerio.dto.RankingDtos.RankingItem;
import com.ministerio.service.RankingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/ranking")
@RequiredArgsConstructor
public class RankingController {

    private final RankingService rankingService;

    @GetMapping
    public List<RankingItem> ranking(@RequestParam(required = false, defaultValue = "TUDO") String periodo) {
        return rankingService.ranking(periodo);
    }
}
