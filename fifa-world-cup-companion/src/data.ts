import { Team, Match, MediaItem, Story } from './types';

// Hotlinked images from HTML
export const IMAGE_STADIUM_HERO = "https://lh3.googleusercontent.com/aida-public/AB6AXuByuSX7gsMjhsv2GbzJh5KVFzedS3EXCMUz7xkg9FZhi6veUhs-PGd0nVzvJoIz0uZJ2wVnfUmWZ5kFJpAvo6rmDnWIje4h1qJIEyHHJ8vcU1pCi0413NT_R2y-v1hDGBi3izBKZ9VvDqu0txMvli69Xdk2N30DifkJ2NWY4eGK3BUdd2-ATuMnx73UycT3U40_EaAmsEBr9j3IuGMu8wSgib8PJAyjyfXmMtXd7XHp_mYU8O6Gp0drhSn5hMlt7Gqa4TB9q5zb4ok";
export const IMAGE_LIONEL_MESSI = "https://lh3.googleusercontent.com/aida-public/AB6AXuCUVjR3JST9XS_MugBYUPKLKnMa4Vg2-YZi4CW3zTBNrtQlG9wefpcFJymRqGy5DrllcZG4hDRgq7k3YUSJnRy8GzCinzMSsW9xNdPE5yMURcH_nWARZ7hsMmb9kg84Q-csADp_X_55uZtdoNse55kL5nsuSeBz6afE9Qp7D1tluIPUK4f3cbatxJOBIOJ-eGpDEbpdx1KLQWjq4UUBlkLoRpSL5SrRYm31Nv9AQcjfRMCOOv07J3JZRlvUCPIxAobLTGXDRsnsnFQ";
export const IMAGE_STADIUM_SPOTLIGHT = "https://lh3.googleusercontent.com/aida-public/AB6AXuBctt__JK_s3fwhDPfLr-LoU48r2UNtbsz2Tm7zdzJhB_yRUehzQ9BsMiS7mki_5ZqLebKxlSBte6GHlvbGy2-ldocMRvbLrlXwxHwSW_ev2i2Xw5DlfrtMptTf3mCcj2nMUFzWJh5lN588j_-CPwlCPTyjGqjRxQiETU_UZjEnmrEO6bXW5QWVx-7-qkZKQ4S8ZQ2UTS3USTUKp4uskJiAP3ubSDniEwzZmzOB3wc9ikeA0mbK4BXiEayaBoAsqnmyszrBe2o4pmM";
export const IMAGE_QUEST_FOR_GLORY = "https://lh3.googleusercontent.com/aida-public/AB6AXuDlu0ml8cXoI30tHX-jElYCWNBttHz6fxNo0zEUUMOA4IZz02RbVRtXysuQkUiXil58syfb4i4dkj0_KaDk47eYAUYOA0KNu8UzwH0rXan-5pM5mrxAtWCj6CN-p2VAzGCivvUv2GKoeC5ytSuZkvvOUB7uU7bvmBXXRj7czMrtkiFBhyuoNeUyEx7ZNFNwcWClmeIfWmgAtduqrLcwOG5kK-0OGVePpUDz1NtiWMmOPmniF2vsvliQMPS_PNS_zcucavHoo9psCWI";
export const IMAGE_NEYMAR_PORTRAIT = "https://lh3.googleusercontent.com/aida-public/AB6AXuBki-x0LPvHnyeM1ft6CUlFHFfFa1DtMjpFZXGeUAymUURk84CVvfLhTqgDgJASystgNPu-sNiZlyBcc7JnseM0AZXmIrIL2VEVBJv-UKyGr7dba2EhqFR6XwIUHvTQwSY2YCeKbOpDzxlqLgr1rM_jI_gOXEEVp-y8ZZSFXcvF7Dnsxq7igd5JPc4-sb3E3soaTOdoDi_AdBdYhiUrYvyPjo_7LwmY1vtNEdjFq3GC9BEWLMEHerp2Eli9CnY-WX52OZMibgTwyhg";
export const IMAGE_MULLER_PORTRAIT = "https://lh3.googleusercontent.com/aida-public/AB6AXuDY6lMLIJFtFVMzl3klJci94cfGdx4Kx5DGuID8iNu_j9qSRGsiY71dsC14LSo_aT3VTJfzvDTvXYiqQsNUnh8UuwPeaqfCBhZMSavWXVZ15fRaHyDz3RuQMAyPFaon75v7QWEZnYlSBwqIUikr__83DCOhMp_ZJtRfCSQ-K9TGPs9zLq_wYokS4YdqJ8YaO2-62CjH7fAIZ73kCddOjdYJw6e0sQoebOZ__pYYgLUsl-DLHPVdvpY4yzfRmxVs_ViUO0Dc6dET4dc";

// Crests and Flags
export const CREST_ARG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCYrfP3whZnmxvwLQvI7zG0yTzKFXK1mccS27YzeHBZEc4PotlFddu3DYj_Kct58DOS9xZS_T0NSrDkWAlPbogeRKqlNWOOoQgzk2MtPkET0_f2P2MjuWV1UffBX6AkNxc5dr7_2qdXy18bNBn0j6GXWMOk8dP89Uu2-oY02V5GxLU1EZ6RZIbxH9jyYfFImdI0iuWf2BeaARpsrlr6djIZ-9JEiCeUNdRxzNke4X04MzCo2Z2t4oZvTBCpXD19sAHL5iy-mWOMDKY";
export const FLAG_ARG = "https://lh3.googleusercontent.com/aida-public/AB6AXuD3HVIFlKaA6HuLPMWxn5yj8DPhrRJ5bjG1HDF3qTu82DiMamZDLakhz5RpE_zr7H5Q-J1p6SeQSZoTDZHPzGNU_0pdJlmg83ppB_XHNOE9topWhuzxVZiKOlgIPIL5bJGWG81r18zGmpNezL2JVSMEsHr2Z5K7WtTDIEYFP-sh-IfM2lXTggAEQJ9UCEorbfLIQyxbuNTI3GMncOnyFiABbCdW6kRzK9DAlz4XRM7Hk3lx7jWgnso_loOoRSncENRVKyD9vwcKFw0";

export const CREST_FRA = "https://lh3.googleusercontent.com/aida-public/AB6AXuCU54W4EDJ3QMlZoB_uQj9tPd6gxYUwM64ygIW05TH_F5_o1AaA9ZSytJEsOwrzXVuUb9EirW3fsgUeEiAOjZh3k2xsbm0yDmR_r7xkGmtZ8h3M0tRj_WANoz6rByuoTvQG0RNxlRVR6_47d2M9Km0Xb7tqyhbM2_e4yE9y13DPMVRwT3Dbn67kdqsBF9jYxaFWoLTbIlWv1d_dWgkHW82MBHkPHVQtPOSoFSY9ngpwdd6rfukVhYFbfqH4FF-BkBbvGcQMb8gDETg";
export const FLAG_FRA = "https://lh3.googleusercontent.com/aida-public/AB6AXuDBBubLJkvhq5CXai7ZiTpr9vkB-mUkG8orkW9A27KcbDvj-lsCQnOl9JjN4Qfaxw7J9gRZKjS2pZXP8QY3C8DYHB_0X2QGnI1QGr0EKXMUHpNFT_FWrNSdFwJt1ay5fHA70ORKQwm2mVg4K47dRv7ox7gyZm1nsK80PL6rfeyGl6yGTPnasFpzOwbRoww07f8yutwDUA5OuTnVgmzvrowcTAoox-yy4GBZ-C6Vi3VM3awi8UtKpR72Qn4mxOfj0H8moWVuNccJ180";

export const FLAG_KSA = "https://lh3.googleusercontent.com/aida-public/AB6AXuABz3V2N3SKac43By5AmbbaHQL_-wzGkj73_ym2jY1epfJ1Hr77KNYc0eDKYIHaEy4Ijympw7PusRtyEFFnA5bAmsheWtw5mMdbGn5yguJjvMkHB3l-Z5pW077YrnXF29kKPdhZ_WCusj_1Zgl-Yq07ZjBpKKQUSAmGGOK1ZDp_IMM3K-zn9spiIBf4xJweo8Rzuwe37KxivTHCN3So-tIwMa_Oxb8mVEKTL9ssuYjwPT99dayLZ-IsU-n0RoRAdgh4HfWG5iCDDag";
export const FLAG_AUS = "https://lh3.googleusercontent.com/aida-public/AB6AXuAXnRxRaJtgGnToyskXTSzt2AR87eKQfgoCzAOJz7YOwz-qFlUDb8z8iLrmi0v8CLDqWCUvcPsfE4OwpY71fBtvGvuFpyX-V0TUdwU4YLV_lUG4m7QXWk--Z2dL583r41i25MOvyXoB0apicWOKc5jpDhmNXPufHkjNwBMC3obLIraevmJQmkkrEva0l6htczpiG-nB88ga68VWnNH6RPO9qDYmFN2TiOcyJFPLoaQYdLY5gxCqbtUY8Q_rrm5f9_2EJL8XUmNNo8s";

export const CREST_MAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuCxVvNgYvUdVCjytZghAWpqMFeVPGNonrl5OH-ngSBBZPeyx5SsQmbOBqXZUiY6nlPVSGD7UIcmnzIDSnFfurpgB1mP-_F2lVes1bZjUg1KRABLzDwHe2YT_P13-zU1cXVWjH-gN78hhErkQKfUwimx1rqMdy_YaKLH96cCFqvO9mqRCIx9QmJtdf5xBQmIGpaP_LFdK-j3_huxVtH8BBqCvtkKazLrtkM2SebVxMh3cq_E5mY3ZdMW5HhyQQKURwDIUYsG4vWnDE8";
export const FLAG_MAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuA6-Kl2SY1qBCYYNj5Kn7hSn6PNAx6FpHIb5RopC5SebTbKH8JFw_lY6iMqqAhud7C50Lu2KoiuNSVGqub8Hqwpn-hgvgZJlvv5M8E2iR0wPZ5bl2zHuUCwz7e3bv9b7Z5t8ufX1HT8EMOFIgshXrIBxuEO_Gn7j7zQTTMNN5Btsu6-bUWM2T2Ny_isu1QWjd0i5BMXleuSMt6CCHjQf-dasPalqG6naYiQ0skEkkK40IbFe5iQnezJpJj-Ue08UpeyefGq2kSstVQ";

export const CREST_CRO = "https://lh3.googleusercontent.com/aida-public/AB6AXuCa-uBM-4hi_JOuVBrfmd7ckMp_Em3vH98mwVd0vq79nRx9z3sNHTwu6K-yJVFx59kj-Ezw-UXBqQ5tgHq1bg8rx35p6qszG_QPPpc9ln5oFjRq2q7XRzc69hqmaAxdfwReQ5qgT6tHb331QHuw5VoXJf8b6PHeRdTdfaD3kkEc0-98RDSrU3ean_WxHRlaO9aaHM4YvJL0WYBOuCz55s9xPYwxNiSu7IaPw2Syo-Xpf4tRygxYF2l_AmXWHzOjvuucBNOggbS5Tqw";
export const FLAG_CRO = "https://lh3.googleusercontent.com/aida-public/AB6AXuD60yysKXBLLtbX0Djdsy_1qyeh58UsdGjzPTD2qAA18Jp-WJl_yWAG8cfElBr1J6WLMx0MkjyiV9607js_itjZAPFIxv4Os6QSxPMFoL6-5-H2FI61-844mMfg6VoTH-mUob9XaL89YXNHimlV7S9SqGubrodPTIVXL9uDi_PEsuCBXh0-RNXGXJZUASQab_cfyMWfuZBrr1dmzsnXiXxTyt3MLBEGCtWxP_PwXOL3uhqk5IiSrhxbFC151zEmm9M7McLilfGVjEo";

export const FLAG_GER = "https://lh3.googleusercontent.com/aida-public/AB6AXuAZTcq62VEPB4bRoMIExtWFHBaSEu4hlgKbFzC7vCim9eQfMxwqayaIXlKGqw1_p65vnI3OaBS63V2GQnABEh4ZDXAXalKJXOxl8cJ2GzYbNK_OzWnEyXhzDnkWXlYj72nuC56PdcXeKxnBZMJwK_KY0-pnG_mk75iYhi0XjQeQwOjZHhVME3cVJW8FNEVUqxRMQuW1cgIp8PZoIVfd8hX0DJMGB_u-43B2aMZG6qtfMbCk0GAl5b03JarmWNVIXGRU2YNA-Mljzfw";
export const FLAG_JPN = "https://lh3.googleusercontent.com/aida-public/AB6AXuDKsLJ11osp1WWBfYvRkeETPVleZvVnI43OrsSsDvPJy3jtaIL-cH_fJIR6lwuVAGG5hpmPpSwly-CKmVBj9ulpgLbOkd9VRfeOfYsJrfU3W2XrErZ5CmhHYUyUH2Fp6BKQwuknsEYwoLjR43-AbvRf8XqeqRouIo7irhzsheXzrZsxDwEohrSjGnvd4icvgABwSqflS5ZDlPzIjED4lB3F0YQaUtHSIrjLxOEiU8N-gtgQ_mMeSvUqPn8sI1eEQ-IBIS53LjmJ5Ec";

export const CREST_BRA = "https://lh3.googleusercontent.com/aida-public/AB6AXuCNl76WDazrIGj7oxepXF3y2qnoMMkGob4irDfz-WKcxESooGC6ddFxhe9BYbdAcKbDKl8dsCz-NiJdZ1y60xiBbqRaQcu-QP8CGBum6Bw98qrvu-bhnsFRJsOQub9zxLCo85v4MpwCdSQLCXDOT6Jp0Qa22SrVOC3WOvdF7ZIyS0h9yPPwy0GWXzQlF1b75M_lVcxEo0ktEZE9P3ikow9C8t_5gpdskxpmN_VegmHuwA6xCFRhu4btfphWa-J8n5qsQ5J18oXAiW0";
export const FLAG_BRA = "https://lh3.googleusercontent.com/aida-public/AB6AXuCNl76WDazrIGj7oxepXF3y2qnoMMkGob4irDfz-WKcxESooGC6ddFxhe9BYbdAcKbDKl8dsCz-NiJdZ1y60xiBbqRaQcu-QP8CGBum6Bw98qrvu-bhnsFRJsOQub9zxLCo85v4MpwCdSQLCXDOT6Jp0Qa22SrVOC3WOvdF7ZIyS0h9yPPwy0GWXzQlF1b75M_lVcxEo0ktEZE9P3ikow9C8t_5gpdskxpmN_VegmHuwA6xCFRhu4btfphWa-J8n5qsQ5J18oXAiW0";

export const CREST_POR = "https://lh3.googleusercontent.com/aida-public/AB6AXuActB8TL3u_5YXTdmVLrw9oI1ZQLWO_p17kqC8OgocoNuIF9dWBp-2Hba9RMwoUol0DLKgiEzQfOCOjM3bq45lwIctVg0EbAl1R4oj9Qf-Cd8nDSUuosUiRB-1rZO62bMK_qVsOOtrm7-Fb0IY4_2vHhoRPkbBCBIsdlyzoKkKTPBI1GHvouTftr--JTkeLtZwGjEt90Pp4-T4Ci91WrWnH0yOdlnoewQz3yiN6kpcspoTlxm3P9DbmrtSf3OZL1AEPkQAgUYPTaHk";
export const FLAG_POR = "https://lh3.googleusercontent.com/aida-public/AB6AXuActB8TL3u_5YXTdmVLrw9oI1ZQLWO_p17kqC8OgocoNuIF9dWBp-2Hba9RMwoUol0DLKgiEzQfOCOjM3bq45lwIctVg0EbAl1R4oj9Qf-Cd8nDSUuosUiRB-1rZO62bMK_qVsOOtrm7-Fb0IY4_2vHhoRPkbBCBIsdlyzoKkKTPBI1GHvouTftr--JTkeLtZwGjEt90Pp4-T4Ci91WrWnH0yOdlnoewQz3yiN6kpcspoTlxm3P9DbmrtSf3OZL1AEPkQAgUYPTaHk";

export const CREST_ENG = "https://lh3.googleusercontent.com/aida-public/AB6AXuD6A57OcAKU_1GfCnH018HB-TD4kUjm6XzcdiByIel7Uz9tpZfYDkgfEuMHvzZp10cKtE8K113sXGfQGH1LS9GYZ8ivPgUBJQGgxFL9yTVG_XGFmBvczDuOuWbvpWMUXGnwIUVYTXDw14vghJrp4syGDtFAheqq4mV65yUOMabaGrsHTadQlXEvdi0Cj_2WZTl5YcH12B1AV4PSfmg_aB6bv2rzvj7OUOhz07X6p3xYNTc92byN9y4BmKv2OIqridOYVxcSTWlQdPo";
export const FLAG_ENG = "https://lh3.googleusercontent.com/aida-public/AB6AXuD6A57OcAKU_1GfCnH018HB-TD4kUjm6XzcdiByIel7Uz9tpZfYDkgfEuMHvzZp10cKtE8K113sXGfQGH1LS9GYZ8ivPgUBJQGgxFL9yTVG_XGFmBvczDuOuWbvpWMUXGnwIUVYTXDw14vghJrp4syGDtFAheqq4mV65yUOMabaGrsHTadQlXEvdi0Cj_2WZTl5YcH12B1AV4PSfmg_aB6bv2rzvj7OUOhz07X6p3xYNTc92byN9y4BmKv2OIqridOYVxcSTWlQdPo";

// Teams Map
export const teamsData: Record<string, Team> = {
  ARG: {
    id: "ARG",
    code: "ARG",
    name: "Argentina",
    flagUrl: FLAG_ARG,
    crestUrl: CREST_ARG,
    points: 6,
    standingsRank: 1,
    wins: 2,
    draws: 0,
    losses: 1,
    goalsFor: 5,
    goalsAgainst: 2,
    group: "Group C",
    history: ["W", "W", "D", "W", "W"],
    starPlayer: {
      name: "Lionel Messi",
      position: "Forward",
      goals: 7,
      assists: 3,
      rating: 9.2,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUVjR3JST9XS_MugBYUPKLKnMa4Vg2-YZi4CW3zTBNrtQlG9wefpcFJymRqGy5DrllcZG4hDRgq7k3YUSJnRy8GzCinzMSsW9xNdPE5yMURcH_nWARZ7hsMmb9kg84Q-csADp_X_55uZtdoNse55kL5nsuSeBz6afE9Qp7D1tluIPUK4f3cbatxJOBIOJ-eGpDEbpdx1KLQWjq4UUBlkLoRpSL5SrRYm31Nv9AQcjfRMCOOv07J3JZRlvUCPIxAobLTGXDRsnsnFQ",
      teamId: "ARG"
    },
    stats: {
      possession: 58,
      passAccuracy: 89,
      shotsOnTargetPerMatch: 12.4
    }
  },
  FRA: {
    id: "FRA",
    code: "FRA",
    name: "France",
    flagUrl: FLAG_FRA,
    crestUrl: CREST_FRA,
    points: 6,
    standingsRank: 1,
    wins: 2,
    draws: 0,
    losses: 1,
    goalsFor: 6,
    goalsAgainst: 3,
    group: "Group D",
    history: ["W", "W", "L", "W", "W"],
    starPlayer: {
      name: "Kylian Mbappé",
      position: "Forward",
      goals: 8,
      assists: 2,
      rating: 8.9,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBwgKed10eFZ13V2Ns1mZIrsNrpBgOuJuA0A1LhKiNYujSq_r2zqozNmLsSyYbX8DwBm2OOBeTHyrIKNBlILdsEXUEj9qbjmSdxUXkhGA14Pc9NQJEhju2b5qJ82_vO2cmB7UxQPuoelnw8kVZOVUM17ABAs_wcDiN6sptFzNVma-Y5Ad375K0y2_d_uZR-vM5icJ-4CIYV6shWTKL4D_0shefFk-0z7fvFX-8Cjsi363BYDxseGkX94sjO7C7PrxCZNG1A1P5Qsk",
      teamId: "FRA"
    },
    stats: {
      possession: 53,
      passAccuracy: 86,
      shotsOnTargetPerMatch: 11.2
    }
  },
  BRA: {
    id: "BRA",
    code: "BRA",
    name: "Brazil",
    flagUrl: FLAG_BRA,
    crestUrl: CREST_BRA,
    points: 6,
    standingsRank: 1,
    wins: 2,
    draws: 0,
    losses: 1,
    goalsFor: 5,
    goalsAgainst: 1,
    group: "Group G",
    history: ["W", "W", "L", "W", "L"],
    starPlayer: {
      name: "Neymar Jr.",
      position: "Forward",
      goals: 3,
      assists: 3,
      rating: 8.4,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBki-x0LPvHnyeM1ft6CUlFHFfFa1DtMjpFZXGeUAymUURk84CVvfLhTqgDgJASystgNPu-sNiZlyBcc7JnseM0AZXmIrIL2VEVBJv-UKyGr7dba2EhqFR6XwIUHvTQwSY2YCeKbOpDzxlqLgr1rM_jI_gOXEEVp-y8ZZSFXcvF7Dnsxq7igd5JPc4-sb3E3soaTOdoDi_AdBdYhiUrYvyPjo_7LwmY1vtNEdjFq3GC9BEWLMEHerp2Eli9CnY-WX52OZMibgTwyhg",
      teamId: "BRA"
    },
    stats: {
      possession: 57,
      passAccuracy: 88,
      shotsOnTargetPerMatch: 13.1
    }
  },
  CRO: {
    id: "CRO",
    code: "CRO",
    name: "Croatia",
    flagUrl: FLAG_CRO,
    crestUrl: CREST_CRO,
    points: 5,
    standingsRank: 2,
    wins: 1,
    draws: 2,
    losses: 0,
    goalsFor: 4,
    goalsAgainst: 1,
    group: "Group F",
    history: ["D", "W", "D", "W", "W"],
    starPlayer: {
      name: "Luka Modrić",
      position: "Midfielder",
      goals: 1,
      assists: 2,
      rating: 8.2,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa-uBM-4hi_JOuVBrfmd7ckMp_Em3vH98mwVd0vq79nRx9z3sNHTwu6K-yJVFx59kj-Ezw-UXBqQ5tgHq1bg8rx35p6qszG_QPPpc9ln5oFjRq2q7XRzc69hqmaAxdfwReQ5qgT6tHb331QHuw5VoXJf8b6PHeRdTdfaD3kkEc0-98RDSrU3ean_WxHRlaO9aaHM4YvJL0WYBOuCz55s9xPYwxNiSu7IaPw2Syo-Xpf4tRygxYF2l_AmXWHzOjvuucBNOggbS5Tqw",
      teamId: "CRO"
    },
    stats: {
      possession: 51,
      passAccuracy: 84,
      shotsOnTargetPerMatch: 9.8
    }
  },
  MAR: {
    id: "MAR",
    code: "MAR",
    name: "Morocco",
    flagUrl: FLAG_MAR,
    crestUrl: CREST_MAR,
    points: 7,
    standingsRank: 1,
    wins: 2,
    draws: 1,
    losses: 0,
    goalsFor: 4,
    goalsAgainst: 1,
    group: "Group F",
    history: ["D", "W", "W", "W", "W"],
    starPlayer: {
      name: "Achraf Hakimi",
      position: "Defender",
      goals: 0,
      assists: 2,
      rating: 8.1,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxVvNgYvUdVCjytZghAWpqMFeVPGNonrl5OH-ngSBBZPeyx5SsQmbOBqXZUiY6nlPVSGD7UIcmnzIDSnFfurpgB1mP-_F2lVes1bZjUg1KRABLzDwHe2YT_P13-zU1cXVWjH-gN78hhErkQKfUwimx1rqMdy_YaKLH96cCFqvO9mqRCIx9QmJtdf5xBQmIGpaP_LFdK-j3_huxVtH8BBqCvtkKazLrtkM2SebVxMh3cq_E5mY3ZdMW5HhyQQKURwDIUYsG4vWnDE8",
      teamId: "MAR"
    },
    stats: {
      possession: 41,
      passAccuracy: 78,
      shotsOnTargetPerMatch: 8.5
    }
  },
  POR: {
    id: "POR",
    code: "POR",
    name: "Portugal",
    flagUrl: FLAG_POR,
    crestUrl: CREST_POR,
    points: 6,
    standingsRank: 1,
    wins: 2,
    draws: 0,
    losses: 1,
    goalsFor: 6,
    goalsAgainst: 4,
    group: "Group H",
    history: ["W", "W", "L", "W", "L"],
    starPlayer: {
      name: "Bruno Fernandes",
      position: "Midfielder",
      goals: 2,
      assists: 3,
      rating: 8.3,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuActB8TL3u_5YXTdmVLrw9oI1ZQLWO_p17kqC8OgocoNuIF9dWBp-2Hba9RMwoUol0DLKgiEzQfOCOjM3bq45lwIctVg0EbAl1R4oj9Qf-Cd8nDSUuosUiRB-1rZO62bMK_qVsOOtrm7-Fb0IY4_2vHhoRPkbBCBIsdlyzoKkKTPBI1GHvouTftr--JTkeLtZwGjEt90Pp4-T4Ci91WrWnH0yOdlnoewQz3yiN6kpcspoTlxm3P9DbmrtSf3OZL1AEPkQAgUYPTaHk",
      teamId: "POR"
    },
    stats: {
      possession: 54,
      passAccuracy: 85,
      shotsOnTargetPerMatch: 10.6
    }
  },
  GER: {
    id: "GER",
    code: "GER",
    name: "Germany",
    flagUrl: FLAG_GER,
    crestUrl: FLAG_GER, // default GER flag serves as a crest in fallback
    points: 4,
    standingsRank: 3,
    wins: 1,
    draws: 1,
    losses: 1,
    goalsFor: 6,
    goalsAgainst: 5,
    group: "Group E",
    history: ["L", "D", "W", "L", "D"],
    starPlayer: {
      name: "Thomas Müller",
      position: "Forward",
      goals: 0,
      assists: 2,
      rating: 6.9,
      imageUrl: IMAGE_MULLER_PORTRAIT,
      teamId: "GER"
    },
    stats: {
      possession: 56,
      passAccuracy: 87,
      shotsOnTargetPerMatch: 12.0
    }
  },
  JPN: {
    id: "JPN",
    code: "JPN",
    name: "Japan",
    flagUrl: FLAG_JPN,
    crestUrl: FLAG_JPN,
    points: 6,
    standingsRank: 1,
    wins: 2,
    draws: 0,
    losses: 1,
    goalsFor: 4,
    goalsAgainst: 3,
    group: "Group E",
    history: ["W", "L", "W", "L", "W"],
    starPlayer: {
      name: "Kaoru Mitoma",
      position: "Midfielder",
      goals: 1,
      assists: 2,
      rating: 8.0,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKsLJ11osp1WWBfYvRkeETPVleZvVnI43OrsSsDvPJy3jtaIL-cH_fJIR6lwuVAGG5hpmPpSwly-CKmVBj9ulpgLbOkd9VRfeOfYsJrfU3W2XrErZ5CmhHYUyUH2Fp6BKQwuknsEYwoLjR43-AbvRf8XqeqRouIo7irhzsheXzrZsxDwEohrSjGnvd4icvgABwSqflS5ZDlPzIjED4lB3F0YQaUtHSIrjLxOEiU8N-gtgQ_mMeSvUqPn8sI1eEQ-IBIS53LjmJ5Ec",
      teamId: "JPN"
    },
    stats: {
      possession: 43,
      passAccuracy: 79,
      shotsOnTargetPerMatch: 8.9
    }
  },
  AUS: {
    id: "AUS",
    code: "AUS",
    name: "Australia",
    flagUrl: FLAG_AUS,
    crestUrl: FLAG_AUS,
    points: 6,
    standingsRank: 2,
    wins: 2,
    draws: 0,
    losses: 1,
    goalsFor: 3,
    goalsAgainst: 4,
    group: "Group D",
    history: ["L", "W", "W", "L", "W"],
    starPlayer: {
      name: "Mathew Leckie",
      position: "Midfielder",
      goals: 1,
      assists: 1,
      rating: 7.4,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXnRxRaJtgGnToyskXTSzt2AR87eKQfgoCzAOJz7YOwz-qFlUDb8z8iLrmi0v8CLDqWCUvcPsfE4OwpY71fBtvGvuFpyX-V0TUdwU4YLV_lUG4m7QXWk--Z2dL583r41i25MOvyXoB0apicWOKc5jpDhmNXPufHkjNwBMC3obLIraevmJQmkkrEva0l6htczpiG-nB88ga68VWnNH6RPO9qDYmFN2TiOcyJFPLoaQYdLY5gxCqbtUY8Q_rrm5f9_2EJL8XUmNNo8s",
      teamId: "AUS"
    },
    stats: {
      possession: 42,
      passAccuracy: 77,
      shotsOnTargetPerMatch: 7.2
    }
  },
  KSA: {
    id: "KSA",
    code: "KSA",
    name: "Saudi Arabia",
    flagUrl: FLAG_KSA,
    crestUrl: FLAG_KSA,
    points: 3,
    standingsRank: 4,
    wins: 1,
    draws: 0,
    losses: 2,
    goalsFor: 3,
    goalsAgainst: 5,
    group: "Group C",
    history: ["W", "L", "L", "W", "L"],
    starPlayer: {
      name: "Salem Al-Dawsari",
      position: "Midfielder",
      goals: 2,
      assists: 0,
      rating: 7.6,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuABz3V2N3SKac43By5AmbbaHQL_-wzGkj73_ym2jY1epfJ1Hr77KNYc0eDKYIHaEy4Ijympw7PusRtyEFFnA5bAmsheWtw5mMdbGn5yguJjvMkHB3l-Z5pW077YrnXF29kKPdhZ_WCusj_1Zgl-Yq07ZjBpKKQUSAmGGOK1ZDp_IMM3K-zn9spiIBf4xJweo8Rzuwe37KxivTHCN3So-tIwMa_Oxb8mVEKTL9ssuYjwPT99dayLZ-IsU-n0RoRAdgh4HfWG5iCDDag",
      teamId: "KSA"
    },
    stats: {
      possession: 45,
      passAccuracy: 80,
      shotsOnTargetPerMatch: 8.0
    }
  },
  ENG: {
    id: "ENG",
    code: "ENG",
    name: "England",
    flagUrl: FLAG_ENG,
    crestUrl: CREST_ENG,
    points: 7,
    standingsRank: 1,
    wins: 2,
    draws: 1,
    losses: 0,
    goalsFor: 9,
    goalsAgainst: 2,
    group: "Group B",
    history: ["W", "D", "W", "W", "L"],
    starPlayer: {
      name: "Harry Kane",
      position: "Forward",
      goals: 2,
      assists: 3,
      rating: 8.4,
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6A57OcAKU_1GfCnH018HB-TD4kUjm6XzcdiByIel7Uz9tpZfYDkgfEuMHvzZp10cKtE8K113sXGfQGH1LS9GYZ8ivPgUBJQGgxFL9yTVG_XGFmBvczDuOuWbvpWMUXGnwIUVYTXDw14vghJrp4syGDtFAheqq4mV65yUOMabaGrsHTadQlXEvdi0Cj_2WZTl5YcH12B1AV4PSfmg_aB6bv2rzvj7OUOhz07X6p3xYNTc92byN9y4BmKv2OIqridOYVxcSTWlQdPo",
      teamId: "ENG"
    },
    stats: {
      possession: 56,
      passAccuracy: 88,
      shotsOnTargetPerMatch: 12.5
    }
  }
};

// Replays / Highlights data
export const mediaItemsData: MediaItem[] = [
  {
    id: "h_hero",
    title: "Final Rematch: Brazil vs France | All 120 Minutes Extended Highlights",
    subtitle: "Witness the absolute drama of the century. Every goal, every save, and the penalty shootout that shook the footballing world.",
    category: "highlights",
    duration: "15:42",
    thumbnailUrl: IMAGE_STADIUM_HERO,
    isTrending: true,
  },
  {
    id: "goal_1",
    title: "Mbappé vs Australia",
    subtitle: "The Perfect Volley - Round of 16",
    category: "goals",
    duration: "00:45",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBwgKed10eFZ13V2Ns1mZIrsNrpBgOuJuA0A1LhKiNYujSq_r2zqozNmLsSyYbX8DwBm2OOBeTHyrIKNBlILdsEXUEj9qbjmSdxUXkhGA14Pc9NQJEhju2b5qJ82_vO2cmB7UxQPuoelnw8kVZOVUM17ABAs_wcDiN6sptFzNVma-Y5Ad375K0y2_d_uZR-vM5icJ-4CIYV6shWTKL4D_0shefFk-0z7fvFX-8Cjsi363BYDxseGkX94sjO7C7PrxCZNG1A1P5Qsk"
  },
  {
    id: "goal_2",
    title: "Messi vs Mexico",
    subtitle: "30-Yard Free Kick Rocket",
    category: "goals",
    duration: "00:32",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAav2pJTJNYi7HaSxsAC7HOpMgpUUvYw39gg-sHnw-vAKn973PpdFhM_LP5wXV5Sp1VY9HbKho604t_YKGVQokubScvWJ1uQjkSH-P2tNlBkTWGBjyOug1XkwAyM8G4Oqar8q3kVSebLnpBR4YZ7vopi0fK5FDRw8UCWbJNvsMfDdVOfFgPQaQN08M3Sd_u7GqYRSCPVCHyHtR8w5r14GwjqoU5doPqboH5QTmdrvqhKX6qoWQ1xhGNtB7BV8XS_EouorhZSe3Dqlg"
  },
  {
    id: "goal_3",
    title: "Spain vs Germany",
    subtitle: "Tiki-Taka Team Goal Masterclass",
    category: "goals",
    duration: "01:12",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCERHiG-wqjCge69A-t6NDjR6MvTQsgxQqtO6OiTQky3OjaZP2SWtftxhotQt5mLoJsjHpfyDbh7Wfk_6-kYSUMf_Lab7tEDCYnl2n9Q88VhlW3Ldo-ySOcs3lHed5GIzsnfqTr4Fn5feZ-L1S0KFFMtxkkUtYjVUC6qCK2qPHlxsCgkZpH-ve78OeU6rPUXSxsew3t82yEbIyOe_epXU62IKNcBKmIWo4tBYFM3LBZEcXpOMH6V_QD-za5Zel8phLFUBeBYCSRY7k"
  },
  {
    id: "goal_4",
    title: "Rashford vs Wales",
    subtitle: "Solo Run & Precise Finish",
    category: "goals",
    duration: "00:58",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0bUPGEK1DkWoif321Jd9dqNBaYkvj4QWAlBqUzq4ZeoCqi9eTAZ7TURIrHtMCkuM8B6Y95IdjUxYlFAbFld3qHP_7fLhbCo-630eSATmef_fFYYaQutt1eNJz8cqDnVP8Eb6S5DCzVfJ53teLeLGDTHvn9aRvFoZZppR0aAZw0gaaB_TF7WWFWy66NUHPOPWPu5T5aqzLUHxcylqKIiVo_LD5MWir-GSnH6nS9iP66jkrYTAw_rFkPWZsZ1D8ITkzVwQwmPR78_c"
  },
  {
    id: "var_1",
    title: "The Millimeter Decision: Japan vs Spain",
    subtitle: "In-depth technical breakdown of the most controversial ball-in-play decision.",
    category: "var",
    duration: "05:12",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBn_91BvYXR-pMgbJvtTvi0sv_Z-dfL8ehoX_21gyBlBxW4eLDGO1-OikyGOk4Uz4c5B7KSQQhU5UA0kkGx0svPd_JEHaw6_KWMey2361sl_h3tDhB2AzqnN0c3aUNL_4IZJEkm0FAn4WOLXKv2uKuXOHHxJtZOuL2xOamN4CoQgGOrUwtZRP1XpBgXAIN82fZ7LCcQwQp5N5zVOEAZUeFUcWZKLALocRCBOzDwzMaG9590b5ByDmiiOxp3XtoMHEWRXfsv1axScSc"
  },
  {
    id: "var_2",
    title: "Penalty Review: ARG vs HOL",
    subtitle: "Full audio of the referee interaction during the Quarter Final heat.",
    category: "var",
    duration: "08:24",
    thumbnailUrl: "" // purely statistical or descriptive in UI
  },
  {
    id: "var_3",
    title: "Offside Technology Recap",
    subtitle: "How the semi-automated systems are changing the game this tournament.",
    category: "var",
    duration: "04:15",
    thumbnailUrl: ""
  },
  {
    id: "replay_1",
    title: "Brazil vs Croatia",
    subtitle: "Quarter Final - 18 Dec 2022",
    category: "replays",
    duration: "124:00",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLxN-XtClIz76iyFYW_hq4I2yT7yTFzkgayhc29ht-COwZZp8Ctt6pUB9bJFG24PelxpdSLctQIDrRJx_m5TYFEm-al96xQMCFmetgPvw-Tnwzrji7FYAJ7XQZAiJwmFbTm-IQTVfViK2jBcfsWKe58nPLesmTPDRAmqtY3Feo9JSY3jkJDEWh5yGdGaqUcMUgf3UofdPLQjyjsPlS5ud7oH6pzh94-YUNUR8MbKiCa9n1o8f_BS8JmqkD53kvgAi1ML4IA04Ojpw",
    opponent: "CRO"
  },
  {
    id: "replay_2",
    title: "Morocco vs Portugal",
    subtitle: "Quarter Final - 10 Dec 2022",
    category: "replays",
    duration: "98:00",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxvw0foSo5mw7t6-anX0BR7SepvHdO_3sE9IU5F7Yr_vOsBOR2XrKsAAUj6YadBcFQ09pL5copMJNOMMwFuiLxgo0NYbhCtosOIrUIHaJqI8Rttlrloz99mwmwz0epytdUTzazrt8_FDje9LhAOpCOHp-DYhfvPY5drEkmPzxqjPsccpZjgorSBs-twJjoVRgWYjzUC-M0K2UwKg76cvDYgOPvRRubGHsn9DIComW6-jT3bHoNyRdY5FSH9j8MPXbBGFWz3C6m1hg",
    opponent: "POR"
  },
  {
    id: "replay_3",
    title: "England vs France",
    subtitle: "Quarter Final - 10 Dec 2022",
    category: "replays",
    duration: "102:00",
    thumbnailUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV6wPV78ep_EGnieah27SuyJuaLJOq1457QkbIXmqfnsZsqGWP-yX2CHNeeSWMMWdSIQ3LAISeS6ebClB3-jK19Xxf_lrj0PwVqnaXBCpc9838X22G8XKHFeqNSHDJv4pM_zOv6QDvEB4scKQ63mHwnR72beN-QKSdTPSbaJW2lmzdggAOMM0dmpq7HUmtUgA6X4zvtOCLmO8tp4m3ntH3H-69ivc2jNl-L4xD_Sq4uivRvMuzJWFBtdzKu9gvTj7qaY7No3LEYOk",
    opponent: "FRA"
  }
];

// Matches Schedule Database
export const matchesData: Match[] = [
  {
    id: "m1",
    teamA: teamsData.ARG,
    teamB: teamsData.KSA,
    scoreA: 1,
    scoreB: 2,
    status: "finished",
    stage: "Group A",
    date: "Tuesday • Nov 21",
    time: "18:00",
    stadium: "Lusail Stadium",
  },
  {
    id: "m2",
    teamA: teamsData.FRA,
    teamB: teamsData.AUS,
    scoreA: 2,
    scoreB: 0,
    status: "live",
    stage: "Group D",
    date: "Tuesday • Nov 21",
    time: "21:00",
    minute: 68,
    stadium: "Al Janoub Stadium",
  },
  {
    id: "m3",
    teamA: teamsData.MAR,
    teamB: teamsData.CRO,
    scoreA: 0,
    scoreB: 0,
    status: "upcoming",
    stage: "Group C",
    date: "Wednesday • Nov 22",
    time: "13:00",
    stadium: "Al Bayt Stadium",
  },
  {
    id: "m4",
    teamA: teamsData.GER,
    teamB: teamsData.JPN,
    scoreA: 0,
    scoreB: 0,
    status: "upcoming",
    stage: "Group E",
    date: "Wednesday • Nov 22",
    time: "16:00",
    stadium: "Khalifa International Stadium",
  },
  // Replays featured live match
  {
    id: "m_live_replays",
    teamA: teamsData.BRA,
    teamB: teamsData.GER,
    scoreA: 2,
    scoreB: 1,
    status: "live",
    stage: "Quarter Final",
    date: "10 Dec 2022",
    time: "20:00",
    duration: "75:46",
    minute: 75,
    stadium: "Stadium 974",
    liveViewerCount: "4.2M",
    events: [
      {
        minute: 75,
        type: "goal",
        title: "GOAL! BRAZIL",
        description: "Neymar Jr. strikes a powerful shot from the edge of the box into the top right corner.",
        player: "Neymar Jr.",
        teamCode: "BRA"
      },
      {
        minute: 68,
        type: "card-yellow",
        title: "Yellow Card",
        description: "Casemiro is cautioned for a tactical foul in the middle of the pitch.",
        player: "Casemiro",
        teamCode: "BRA"
      },
      {
        minute: 54,
        type: "goal",
        title: "GOAL! GERMANY",
        description: "Niclas Füllkrug scores with a brilliant header from a corner kick.",
        player: "N. Füllkrug",
        teamCode: "GER"
      },
      {
        minute: 12,
        type: "goal",
        title: "GOAL! BRAZIL",
        description: "Richarlison drives a low volley past the goalkeeper after an outstanding team build-up.",
        player: "Richarlison",
        teamCode: "BRA"
      }
    ],
    stats: {
      possessionA: 58,
      possessionB: 42,
      shotsOnTargetA: 8,
      shotsOnTargetB: 3,
      cornersA: 6,
      cornersB: 2,
      foulsA: 12,
      foulsB: 14,
      savesA: 2,
      savesB: 6,
      yellowCardsA: 1,
      yellowCardsB: 1
    },
    lineupA: {
      formation: "4-3-3",
      startingXI: [
        { name: "Alisson", number: 1, position: "Goalkeeper", rating: 7.2 },
        { name: "Danilo", number: 2, position: "Defender", rating: 6.8 },
        { name: "Marquinhos", number: 4, position: "Defender", rating: 7.4 },
        { name: "Thiago Silva", number: 3, position: "Defender", rating: 7.5 },
        { name: "Alex Sandro", number: 6, position: "Defender", rating: 7.0 },
        { name: "Casemiro", number: 5, position: "Midfielder", rating: 8.0 },
        { name: "Lucas Paquetá", number: 7, position: "Midfielder", rating: 7.1 },
        { name: "Neymar Jr.", number: 10, position: "Forward", rating: 8.4 },
        { name: "Raphinha", number: 11, position: "Forward", rating: 7.3 },
        { name: "Vinicius Jr.", number: 20, position: "Forward", rating: 7.9 },
        { name: "Richarlison", number: 9, position: "Forward", rating: 8.2 }
      ]
    },
    lineupB: {
      formation: "4-2-3-1",
      startingXI: [
        { name: "Manuel Neuer", number: 1, position: "Goalkeeper", rating: 7.0 },
        { name: "Niklas Süle", number: 15, position: "Defender", rating: 6.5 },
        { name: "Antonio Rüdiger", number: 2, position: "Defender", rating: 7.2 },
        { name: "Nico Schlotterbeck", number: 3, position: "Defender", rating: 6.7 },
        { name: "David Raum", number: 3, position: "Defender", rating: 6.9 },
        { name: "Joshua Kimmich", number: 6, position: "Midfielder", rating: 7.8 },
        { name: "Leon Goretzka", number: 8, position: "Midfielder", rating: 7.3 },
        { name: "Thomas Müller", number: 13, position: "Forward", rating: 6.9 },
        { name: "Ilkay Gündogan", number: 21, position: "Midfielder", rating: 7.5 },
        { name: "Jamal Musiala", number: 14, position: "Midfielder", rating: 8.1 },
        { name: "Serge Gnabry", number: 10, position: "Forward", rating: 7.1 }
      ]
    },
    chat: [
      { username: "SambaFan99", message: "NEYMAR IS UNREAL!!! What a strike!", timestamp: "20:15", teamCode: "BRA" },
      { username: "BundesTrain", message: "Neuer almost had it, we need a response now", timestamp: "20:16", teamCode: "GER" },
      { username: "GoalGazer", message: "Brazil are playing Jogo Bonito today!", timestamp: "20:16", teamCode: "BRA" },
      { username: "KahnDisciple", message: "Sub in Füllkrug, our forward line is static", timestamp: "20:17", teamCode: "GER" },
      { username: "RonaldoRetro", message: "This reminds me of 2002 final, beautiful football", timestamp: "20:18", teamCode: "BRA" }
    ]
  },
  {
    id: "m_bra_cro",
    teamA: teamsData.BRA,
    teamB: teamsData.CRO,
    scoreA: 2,
    scoreB: 1,
    status: "finished",
    stage: "Quarter Final",
    date: "18 Dec 2022",
    time: "18:00",
    stadium: "Lusail Stadium"
  },
  {
    id: "m_mar_por",
    teamA: teamsData.MAR,
    teamB: teamsData.POR,
    scoreA: 1,
    scoreB: 0,
    status: "finished",
    stage: "Quarter Final",
    date: "10 Dec 2022",
    time: "16:00",
    stadium: "Al Thumama Stadium"
  },
  {
    id: "m_eng_fra",
    teamA: teamsData.ENG,
    teamB: teamsData.FRA,
    scoreA: 1,
    scoreB: 2,
    status: "finished",
    stage: "Quarter Final",
    date: "10 Dec 2022",
    time: "20:00",
    stadium: "Al Bayt Stadium"
  }
];

// Stories Feed
export const storiesData: Story[] = [
  {
    id: "story_1",
    title: "Last Minute Thriller: Argentina Secures Quarter-Final Spot",
    summary: "A dramatic late goal from the captain sends the fans into a frenzy at the Iconic Stadium.",
    category: "Match Report",
    readTime: "5 MIN READ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZqv-veZYGYJogLjHfEvoI6ZxhVXGbFjLsOfn1T3NREWA1J51sqF2gaF-tTSgKcKTz1xkobEUHcmcwOFI8GR5wkfLLHZ8d3OKXV3opBHNWuya4tWJeFqk1zFfhIkKyX-j3h4koKxW51VfuWRmzp7Rl72gGUhvEGHV7-r52QFXTb_byNtMUaSH9yNQxSfzZzUjpDWliOlumQdSVGsvo-nJz4I_hsSqbiS7dtVaHt1uh_UUSbR0Oel-k5Q2Y18p9uNNKO2eOXwviL-8"
  },
  {
    id: "story_2",
    title: "New semi-automated offside tech explained",
    summary: "How AI-tracked skeletal cameras and ball-inertial sensors are reducing visual margins.",
    category: "Tech",
    readTime: "3 MIN READ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWlKfXc4ecWeOjS0rIfq019jgQb3zWPeWXB9kjp5SwJ4r5bOj9G2ZUabjmIm9cyUtVIMOyuBhswonQQTDsJ7qvQi7xtZxYJssVPbVVRxkLPt-RJvGHAlVsGo0CcKsNrtftbh7nGZ2wQL--ml2hChhUf7JEQZdKIAf2RPLKDaGmWzHsp6Ff6Q3zNU-YmwNhmK9_1uOPevHWQRl2vH80cMzjG6EmX2JCp2QjO23_oVgPhs16to_3RhewnHiY_zDLBlrPbvZ-S--P6B4"
  },
  {
    id: "story_3",
    title: "Fan Zone: Best atmosphere in Doha so far",
    summary: "Waving flags, chants, and spectacular light shows are giving fans a lifetime memory.",
    category: "Fans",
    readTime: "4 MIN READ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCirJrld2IjECG9KlwGCANumH9Fqj-jgLP9g5iRubrwnV3Mz1WEuzsgbOs7IFe1tl2APrE2jRFpmPpjTdeO9MksScBmrkjaaHlPbpiLDeDemvT6csjV2Q_Nyv1yJ-l7hEhN2etxrHv5onOj7YTbndXtsxS7AuoLczcLRXOLcIJY89XIbdpl09D6RV2S45SXtJlF1VtCN2Szw3FduD1C0gU813zHAeYwsAR1GlwwIHrTi2H_LC5jVASMvpobpPvNm2gnJicOoBxdzkw"
  },
  {
    id: "story_4",
    title: "Quarter-final matchups: By the numbers",
    summary: "Detailed historical and tactical breakdown of high stakes matches ahead.",
    category: "Stats",
    readTime: "6 MIN READ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAe_tKnCKNKKMtC0GAPL5X2i0jiB5uKwKgi8EVg__Nuz6gAUl4HoMAU8tTq04GcYElSAjWSnf41GYb3IlHDah280gsF9blp1x6W016pxoTpx9t1OlPUnRWv82CPv3ghB758kAn-4C81MLWnxmvq0McUGygbneMp-0xXbL_u6XUuErPws3oeOmK1yVsuzIanKtrq4ChdrsmPqWtqL-p2KF0fsteWuco_tQLriJcbvaJzfdCLTq5yH0zWEHkhcCLYKpDf3hWb13ONVgk"
  },
  {
    id: "story_5",
    title: "Di Maria cleared for World Cup Final start.",
    summary: "The winger completed full training sessions yesterday, giving Messi a crucial wing partner.",
    category: "Injury Update",
    readTime: "4 MIN READ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx8Ma08BKLpdMpzWYvBsmUQEWwddNkwIY1dyc6IWJjApXTZSk2h0SalhZ5ejXHJXoTUWhpPW4o1LRDBBpeHmg6rKzQNaK3dWscBK9zkE4YnDu-Ba_ztuKNB-oFTkAAkeJPTLmt96ZRth_oVVR7eb7Z9AbDn9o3FbS8I1DIS0agM9g3WyYu63H42dgSlkEwezJKA5vg6rdn0uUMZ87zNMLswjLSer9IxR3qER3-qpn3AVq2tboo-1zNDgbxKv6FTBMW12vT3eKJV9s"
  },
  {
    id: "story_6",
    title: "Scaloni's masterplan: Neutralizing the French midfield.",
    summary: "How the coaching staff plans to control the tempo and deny France vertical counters.",
    category: "Tactics",
    readTime: "2 MIN READ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFutnv-jMYN1d3RUdyrY4sQroV8gVg-RL8iPgw4QA4hoy6eFcOxD3A39HzdwoVQvMdV7LNwtk97HtgHbZFWwm7w0Ce8fNoI722hijg4RRE_Go3VzpmSHIGgFmKqm2I3DCJkRvIQyLcJbcAC97QzS_o6COcYb5SN3j-eZxHwBEoSQkOL4qchbTC2-4H2wriFB0pyQ0q_PSKabCq3J7HR3UwBQsMSoYzeLYkAIYdc35vVyxhcMmFsaUJg9E_e2B4G3TxVwly4uKItAQ"
  }
];

// Bracket Round node configuration
export interface BracketNode {
  roundName: string;
  matches: {
    team1: string;
    team2: string;
    score1?: string;
    score2?: string;
    status?: string;
    logo1?: string;
    logo2?: string;
    date?: string;
  }[];
}

export const bracketRounds: BracketNode[] = [
  {
    roundName: "Round of 16",
    matches: [
      {
        team1: "Netherlands",
        team2: "USA",
        score1: "3",
        score2: "1",
        status: "FT",
        logo1: FLAG_FRA /* placeholder */,
        logo2: FLAG_AUS,
        date: "3 Dec"
      },
      {
        team1: "Argentina",
        team2: "Australia",
        score1: "2",
        score2: "1",
        status: "FT",
        logo1: FLAG_ARG,
        logo2: FLAG_AUS,
        date: "3 Dec"
      },
      {
        team1: "Japan",
        team2: "Croatia",
        score1: "1(1)",
        score2: "1(3)",
        status: "Pen",
        logo1: FLAG_JPN,
        logo2: FLAG_CRO,
        date: "5 Dec"
      },
      {
        team1: "Brazil",
        team2: "South Korea",
        score1: "4",
        score2: "1",
        status: "FT",
        logo1: FLAG_BRA,
        logo2: FLAG_AUS,
        date: "5 Dec"
      }
    ]
  },
  {
    roundName: "Quarter Finals",
    matches: [
      {
        team1: "Netherlands",
        team2: "Argentina",
        score1: "2(3)",
        score2: "2(4)",
        status: "Scheduled • Dec 09",
        logo1: FLAG_FRA,
        logo2: FLAG_ARG,
        date: "Dec 09"
      },
      {
        team1: "Croatia",
        team2: "Brazil",
        score1: "1(4)",
        score2: "1(2)",
        status: "Scheduled • Dec 09",
        logo1: FLAG_CRO,
        logo2: FLAG_BRA,
        date: "Dec 09"
      }
    ]
  },
  {
    roundName: "Finals",
    matches: [
      {
        team1: "Argentina",
        team2: "France",
        score1: "3(4)",
        score2: "3(2)",
        status: "Finished Dec 18",
        logo1: FLAG_ARG,
        logo2: FLAG_FRA,
        date: "Dec 18"
      }
    ]
  }
];
export const standingsData = {
  "Group A": [
    { team: "Netherlands", pts: 7, wins: 2, draws: 1, losses: 0, goals: "5:1" },
    { team: "Senegal", pts: 6, wins: 2, draws: 0, losses: 1, goals: "5:4" },
    { team: "Ecuador", pts: 4, wins: 1, draws: 1, losses: 1, goals: "4:3" },
    { team: "Qatar", pts: 0, wins: 0, draws: 0, losses: 3, goals: "1:7" }
  ],
  "Group B": [
    { team: "England", pts: 7, wins: 2, draws: 1, losses: 0, goals: "9:2" },
    { team: "USA", pts: 5, wins: 1, draws: 2, losses: 0, goals: "2:1" },
    { team: "Iran", pts: 3, wins: 1, draws: 0, losses: 2, goals: "4:7" },
    { team: "Wales", pts: 1, wins: 0, draws: 1, losses: 2, goals: "1:6" }
  ],
  "Group C": [
    { team: "Argentina", pts: 6, wins: 2, draws: 0, losses: 1, goals: "5:2" },
    { team: "Poland", pts: 4, wins: 1, draws: 1, losses: 1, goals: "2:2" },
    { team: "Mexico", pts: 4, wins: 1, draws: 1, losses: 1, goals: "2:3" },
    { team: "Saudi Arabia", pts: 3, wins: 1, draws: 0, losses: 2, goals: "3:5" }
  ],
  "Group D": [
    { team: "France", pts: 6, wins: 2, draws: 0, losses: 1, goals: "6:3" },
    { team: "Australia", pts: 6, wins: 2, draws: 0, losses: 1, goals: "3:4" },
    { team: "Tunisia", pts: 4, wins: 1, draws: 1, losses: 1, goals: "1:1" },
    { team: "Denmark", pts: 1, wins: 0, draws: 1, losses: 2, goals: "1:3" }
  ]
};
