/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Restaurant } from "./types";

export const initialRestaurants: Restaurant[] = [
  {
    id: "hyehwa-kalguksu",
    name: "혜화칼국수",
    category: "한식 / 칼국수",
    rating: 4.5,
    bannerImage: "https://lh3.googleusercontent.com/aida/ADBb0uhv9DyUs5oRuhRvH6ag7YD78AGq05CpCrRPKS3lrfVzRIsPgflQndrboRgsuTn9K-5lI3yti4ecw6Ekte1Sl6Bef3HpZVa6q5uCRvXihSVyRL5rIqQTXWjnPEtOpPK3x0iAIwdUCfXhDWwYMk7omAgddeHP89Jmxk5xsrVgSvEDCgBD-GrPKqOx3mW9JR8mpW9KIC2buZyf9vPMlqVwLRE8IWFnVfzcmUsnEml-3zcWhmPKe7jdlEoxWQsQ",
    mapImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKLM5J6a7a0gEQom7ZnvF70PHCAF3n5J4L2Q_lqgUJwQPenfN9VbOtBTxeSeV8XaGF3Ki-itdvt6-X463XhRJabNpt2YsDgt0Is1JiNrgzOgsWknb7NkmPTnGlGRRblo9NfCFju2DcP36g-8YYNwjYPH-JOK6ixl7f-tqPJ_rq4-vVKBcveydaebZBL1-bhnSZWIN4Smn9pyL-5w8EPhKsckawzvukA4uI27Ix708f2jiqeCg7HJD0DspDsQpTF3wIJ-31fb8xHEmc",
    description: "30년 넘는 역사와 정통을 자랑하는 혜화동 대표 맛집. 진하게 끓여낸 정갈한 사골 육수에 부드러운 안동 가락국수 스타일 면발과 참기름을 솔솔 뿌린 고명이 매력적인 곳입니다. 겉바속촉 튀겨낸 흰살 생선튀김은 남녀노소 사랑받는 이 집의 시그니처 술안주 겸 별미입니다.",
    studentBenefit: "정화예대 학생증(모바일 포함) 제시 시, 메뉴당 1,000₩ 즉시 할인 또는 음료수 1캔 무료 제공!",
    averagePrice: "10,000₩ ~ 18,000₩",
    distanceFromCampus: "혜화관 도보 5분",
    recommendTags: ["30년전통", "사골국수", "노포감성", "국물대박", "생선튀김"],
    waitingTeams: 2,
    averageWaitTime: "10분",
    menu: [
      {
        id: "hk-1",
        name: "국시 (사골 칼국수)",
        price: 10000,
        image: "https://lh3.googleusercontent.com/aida/ADBb0uhv9DyUs5oRuhRvH6ag7YD78AGq05CpCrRPKS3lrfVzRIsPgflQndrboRgsuTn9K-5lI3yti4ecw6Ekte1Sl6Bef3HpZVa6q5uCRvXihSVyRL5rIqQTXWjnPEtOpPK3x0iAIwdUCfXhDWwYMk7omAgddeHP89Jmxk5xsrVgSvEDCgBD-GrPKqOx3mW9JR8mpW9KIC2buZyf9vPMlqVwLRE8IWFnVfzcmUsnEml-3zcWhmPKe7jdlEoxWQsQ",
        description: "진한 한우 사골 국물을 부드럽고 가늘게 뽑은 안동식 칼국수 면에 더해 정갈하게 담아낸 원조 국시.",
        category: "식사"
      },
      {
        id: "hk-2",
        name: "생선튀김 (소)",
        price: 18000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKgxyb3DA6Fs9UfAV9sjg0XKh5LjBjmrWfbFdq7BbAl34aw0ymmDcG6hCtFm5PEDitCnu3SHwl9Sy3aW1jsHw22s1vUaBw9Ku7q_GHRuuUczpYzo2IULGoiQ0L7Y_ZG3vrJ8CaloJkPblQXFU9XO6vQhNApk4BhJ013jgTMVmCORH4bPARpcQqNGn0qRSfu5VoNUT2-SZGSNhgK6KULD9vJmqhzi6RvuUDc71Q8lDGmX25Zk2n2OO4Ta93VQhswiXzYrR61tLvOh4Q",
        description: "부드러운 대구살을 즉석에서 바삭하고 두껍지 않게 튀겨내 입안에 넣는 순간 사르르 녹아내리는 극상의 별미 튀김.",
        category: "요리"
      }
    ],
    reviews: [
      {
        id: "r-hk-1",
        author: "김민재",
        department: "연기예술전공",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhvHh0ilEQJr5zyDST6Eqxje-86Fhz4ZGnucxE8H-2SNntkLp5IZaA929jEHz2YcovSt0FyxR-5JpXFPLeMDQ9z600Nf6xkIX9ZUfV0122rc9KxStdk8lYdv89J3TiF3DVI93OCnTKP_-NNY5q86f-Yny42RFLxXKQKverrhb7Ea4suN6XjiDtfirgmaUevTR55ojLVQ45QtE5HXHyDxFzkJXyBbWLS06JFiC6nZuRRgFcwOWfyzmYZoaPlM2btOT1ntugjZNMlEp8",
        rating: 5,
        content: "비 오는 날 공강 시간에 가기 최고예요! 사골로 깊게 우려낸 국물이 어마어마하고 무엇보다 생선튀김은 꼭 시켜야 합니다!! 갓 튀겨서 진짜 고소하고 바삭해요! 정화예대 제휴 혜택으로 음료수까지 받아서 더 기분 좋았습니다.",
        date: "2026-05-18",
        recommendTags: ["비오는날필수", "생선튀김강추", "국물대박"],
        photo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKgxyb3DA6Fs9UfAV9sjg0XKh5LjBjmrWfbFdq7BbAl34aw0ymmDcG6hCtFm5PEDitCnu3SHwl9Sy3aW1jsHw22s1vUaBw9Ku7q_GHRuuUczpYzo2IULGoiQ0L7Y_ZG3vrJ8CaloJkPblQXFU9XO6vQhNApk4BhJ013jgTMVmCORH4bPARpcQqNGn0qRSfu5VoNUT2-SZGSNhgK6KULD9vJmqhzi6RvuUDc71Q8lDGmX25Zk2n2OO4Ta93VQhswiXzYrR61tLvOh4Q"
      },
      {
        id: "r-hk-2",
        author: "이지영",
        department: "미용예술학부 (메이크업전공)",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCK4zexze-sPagofzpViAlwqmTwfLSG0WD40xHRQgJn0fKUhMyuXaiYr58uFoZYij1XEZppG3kXBt9HclWwJlZixLpnYArFaZeQ1iiJXrbGJDSYxZt-AZ7luNq3zcBBlVtXmPV3Vca2jUI7lb9omhLcpJ_diK-gv6ujeqOWDVPJQIlEzjqt26FR5MyneLQuf8FnfHs-pMWjMnmen0_SAQtdT1CAtemQ2jS52LJotF0xKHpYFpSkdbUBzAr69uyFfpaqUNklTbeuyYPu",
        rating: 4.5,
        content: "자극적이지 않고 속 편한 국수를 먹고 싶을 때 가는 단골집입니다. 깔끔하고 슴슴하지만 내공 있는 육수가 계속 생각나요. 양도 많아서 든든한 점심 식사로 딱이에요.",
        date: "2026-05-12",
        recommendTags: ["건강한맛", "메이크업과맛집", "점심공강"]
      }
    ]
  },
  {
    id: "baaocha",
    name: "바오차 (Baaocha)",
    category: "중식 / 딤섬 & 수제바오",
    rating: 4.7,
    bannerImage: "https://lh3.googleusercontent.com/aida/ADBb0ui6X5Xyi1zoLe1ov7lgxLW6xfXF0W4BSMH0lgmvTWVz8A1yh04gdee07ppkwaDQ7FiW8ZseY9NwYWfDRM8eSGjqbGg_DoOivtUu9nvlaVr5WzoeoYjrFW-iVpjVjwbZirIuv0rvrdWfqHCWXiXh02iI7233fbTasTNNhfaKn46nT7MFxnFee9ImCIZsXUknzuzIhtTMmf9TEYC3ZRbMHNWmXtMad3cbM1PvOnbWQuw3G3rmbGHOi5UYRNI",
    mapImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0ZNC8H0bhgXa7gYxfVRjONdT_atvD0pRYcXcrxvmDNtOC_CsmJayRm5xto7m4sfl9aJyjvupVDkCOIr3qrMci3OHMm4f2ekqV6ah6xGnr8eix8ipP3xQJwwF4fjX75w9CreeZ4pTcIgli0hAkWbgEq0c2eIf4BUknF7jyJgN-qno7gRQT4wdT58tfiXNolJQf4TmzGKDSmOTCnu5ykE6hdefL816HxW3qt2O_S1gZXBrTIpqJkKkobwuiG7lOPqfNnJOTNsANMWz",
    description: "정성을 다해 매일 빚어내는 수제 딤섬과 스팀 바오 브랜드. 육즙이 영롱하게 뿜어 나오는 소룡포와 하가우의 쫄깃한 식감은 일품입니다. 아시안 캐주얼 감성의 아늑한 인테리어로 학생들의 데이트 코스나 소모임 장소로 강력 추천하는 딤섬 최강 맛집입니다.",
    studentBenefit: "모바일 학생증 구비 시 결제금액 전체에서 10% 파격 특별 할인 혜택!",
    averagePrice: "7,000₩ ~ 16,000₩",
    distanceFromCampus: "혜화관 도보 3분",
    recommendTags: ["딤섬명가", "수제바오", "육즙폭발", "감성플레이스", "인스타맛집"],
    waitingTeams: 0,
    averageWaitTime: "바로 입장",
    menu: [
      {
        id: "bo-1",
        name: "수제 바오즈 (3pcs)",
        price: 7000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmWC8l4ldytvA6zuwUWQQohbsgrouJkUSo2C4mr6n6Q9DiqffN5Bd1hAfYloZQdrhMUL9XlHXDgpZUWGmHV4ll8j70vkyL1C-wgBr2Mhix40MP_Q-npg5tzA2E2tgHR5mThPbSODum3IkAcw0V4zhbX_HMNWw-VHAH2SE08gbTG4sRZ-v12i02fpPvYt51eVdPcAg7P56KWOhdIDfK4FMuQcfQ6FLz6Oag32SDi3t4NARgO-JwwvLgIK42lho6PYebzQmYVATZtIqI",
        description: "전통 스팀 기법으로 폭신하게 쪄낸 피 안에 직화 고기 소를 실하게 채워 넣은 바오차이 대표 바오즈.",
        category: "딤섬/만두"
      },
      {
        id: "bo-2",
        name: "쫄깃 하가우 (4pcs)",
        price: 8500,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDH3x35n88yvFi6j9AfMLRA9ji5OTPMYAiT5hHWAm_mOHBI75ZU_QppIpSnedyZdfRbg3dBJxDN5LSRXsp9N_hBP_G6mUZXCTljfgfFBLiUFcEVf7eN9iLYTl5madK--Zxhm7Pu7MsHGICqVCgjClQRTvRwIjYjUNyWD8DVCx90nO23EVIERlKWaDhKf5qaQfgmNyyvlwFOQ8MbA33n5gWMziz6Pv4ug8qo_3KMjCW9qCNw5KymnvPI9aeaTaEUD-eBKdAKfMVMmjKG",
        description: "얇고 반투명하고 쫄깃한 전분 피 속에 탱탱하고 통통한 통새우 살이 영롱하게 씹히는 고급 홍콩식 만두.",
        category: "딤섬/만두"
      },
      {
        id: "bo-3",
        name: "육즙가득 소룡포 (4pcs)",
        price: 8000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkdbKa7GQ4zW743WkSQrr3aQcJG6RkuPriMVSV2dvYq6rihjNUgfo1esPwNOMwyqqAvA8TQ-vDwtvGRXxyBUQ_iQuNwoR2ynbIiceinXgVvOYXcQlPloQr-JewYq6hYeWnuFY0NqBOsEJ0Ao0tGG9TaRSurjAUz_kuFdUQ18ooWbBXjtA64ATP4igoacLwQr5xcyap1HCxV_3hsBKFTIvd_iHNM2ZTTWWyXF_ppP2wPnBjgeCx2l7QGXJtOkpGTrW0eG6r9ezwMYLQ",
        description: "한입 베무는 순간 풍부하고 맑은 고품격 육즙이 숟가락 가득 흘러넘치는 샤오롱바오.",
        category: "딤섬/만두"
      }
    ],
    reviews: [
      {
        id: "r-bo-1",
        author: "최재웅",
        department: "디저트베이커리과",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuANr9nc3JbbK0DICUXrQaOragAgghCPbfMJikJc2YfEW2yJ1BpWjqzupAiMwHVS2haNbTFxv9p9N6bG82X1WdBqsseVUghhZnGuFMlkBYmhJXE8IcIM3OMhQbNJFtGYTcBPbyxfc7Hj3Ml0_o3ssXa4HvbXp6NFkIxZKaYiSJ7NJJf-uJlz7w3vbW9J9Qvl1tiC4QSWl25BzDbngeTjO33UK_YStfF3BQtCdlZhRhEazvHKRKdEhkWZ8zN_Uj1aMPv14a_TkD5_07w1",
        rating: 5,
        content: "와, 여긴 피 반죽과 발효 제빵 기술이 정말 좋습니다. 바오즈 빵이 퍽퍽하지 않고 머시멜로우처럼 보드랍게 입에 감겨요. 무엇보다 속 재료의 감칠맛이 폭발해요! 단골 꾹입니다.",
        date: "2026-05-19",
        recommendTags: ["반죽예술", "딤섬최종보스", "새우하가우강추"],
        photo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDRnbarD_jWjUIr9VSqEkvXc4E4mDQVNVzps-dyDl8Ywab2zCU6vcscixngpfHIFDx7LiQaoSc6PpfrlIlcDky-zhd5z-8G-xtyaUU3S-DLPTRI5R6zfOx1DbNq8oJFpg7-Aj1mvGxx8VaW7FF9PSLIzBhwfID4sojz-FjTc0u8e1HkpIZVFW84QVwzGEpRRZRRy3s4_vi3TsD2I21q9PwKzYYfEhRop9_JvzivZwVZDySi4e8KHCZdcChQbaDRT6mEHy6P0xRbXw8"
      },
      {
        id: "r-bo-2",
        author: "박서연",
        department: "방송영상실용예술학부 (영상편집전공)",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhvHh0ilEQJr5zyDST6Eqxje-86Fhz4ZGnucxE8H-2SNntkLp5IZaA929jEHz2YcovSt0FyxR-5JpXFPLeMDQ9z600Nf6xkIX9ZUfV0122rc9KxStdk8lYdv89J3TiF3DVI93OCnTKP_-NNY5q86f-Yny42RFLxXKQKverrhb7Ea4suN6XjiDtfirgmaUevTR55ojLVQ45QtE5HXHyDxFzkJXyBbWLS06JFiC6nZuRRgFcwOWfyzmYZoaPlM2btOT1ntugjZNMlEp8",
        rating: 4.5,
        content: "매장 음악도 좋고 인테리어가 완전 힙해요. 팀플 영상 피드백 끝나고 지친 몸으로 여유 있게 소룡포에 맥주 한잔 곁들이면 천국이 따로 없습니다. 정화예대 제휴 10% 할인은 꼭 챙기세요!",
        date: "2026-05-14",
        recommendTags: ["분위기깡패", "트렌디딤섬", "10퍼센트대박"],
        photo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBthpgBtSAkCPVhtEr6rIQGQPfr6WBj5eHbNJS6wyqm9kFhjLz6ScMOUglKEcEdmxvNtQ6YlgA-HuCdgI_mLl5bpu0TfvWY-PoQ52u9sHVL8vbqEzLl_a4zHLrbz0kknMmHFTswK1--MZfX3eDRXmZvJDfqZ8Dsh9vYujY1hiuQpdttdTqnFAdDHQTYeEcHwpiiVheaf_KF2H3B-TFLK2cSKDIt3K9pTWm_YmMHrb8GJrTBLIHWYiqjKOLs87xZ9UMqCZhfy7Pt-srs"
      }
    ]
  },
  {
    id: "jeongdon",
    name: "정돈 (Jeongdon)",
    category: "일식 / 프리미엄 돈카츠",
    rating: 4.8,
    bannerImage: "https://lh3.googleusercontent.com/aida/ADBb0uhZEyRWjhq2KKBCexxWfvWawAawHc_PBNZDk6e1aauab5nG86TMn930gdzOfYnNoaLCjNDCUIFRXoJxWUUoGz5eyQDz4bTv7HsLrlHEfm-yzfwOkdF9bY9d0U8qAMLQRTfs5HQluUSa0G0PM77bTiaE6_UkONzqIPiNFmsxHnQlRf0R_9RSRHK06ffhXEt5sVY8VcBhWV6Go8YPv1DZNQiUv-FO-2pFXh8UTL1O7VAineb7i7olDcj-xgrl",
    mapImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzHOadspjGUd_3GyAfKxdPk-b0iCBu4ptTRhBGIICZ5ArAUaftHitMuJUMCGXUNhL8_TekrEM7-t2Jo7RyrE4G958oMLWdAqDnF1pzjIp0vq6Kjbu21zmrjuPIIt-PJRHOlRZtGvkjvRLddCldwcmGQUOigyRI7x7QDaVEW8EYq2Ifduv-LTpzyJelvCvyY1C1NWTqI6lRMGwZa4upRjj5QID6a86AlKgDo9mrwvVxyAS2jWOXS-D0uAT5mzlGS-j8Q1Q3CspCKUWX",
    description: "대한민국에 프리미엄 수제 생돈카츠 붐을 이끌어 낸 최고 존엄 맛집. 저온 숙성 및 저온 튀김을 고집하여 선홍빛이 은은하게 감도는 부드럽고 쫄깃한 고기와 육즙, 특허받은 레몬 소금으로 풍미를 영혼까지 폭발시킨 장인의 예술 카츠를 판매합니다.",
    studentBenefit: "무료로 일반 우동 국물을 프리미엄 얼큰 미니우동으로 가츠 세트 시 무료 업그레이드!",
    averagePrice: "14,000₩ ~ 22,000₩",
    distanceFromCampus: "혜화관 도보 4분",
    recommendTags: ["인생돈카츠", "두툼한안심", "육즙팡팡", "프리미엄식사", "웨이팅필수"],
    waitingTeams: 5,
    averageWaitTime: "25분",
    menu: [
      {
        id: "jd-1",
        name: "동글 촉촉 안심 돈카츠",
        price: 15000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu7o2441EuXfBZAqDlRBMtKNl8ukq3I4HtKtvf05_AFOiZUvQ77ipkWY4ZoyTtU5x2fkUIjGR4eJ-ZnH5fDyeAa_80O-9mne4NSAJfl1abA11zTIQQau5NqQ4PWJNIC_tzzxS6_Peoqoixi4iqOa44X1iY1UJWjOY8qKDXeWo3VMRVNFh_kumn7WUybEmdqxOo_glp4mg9lKtLrCKpYtbGA6qwCXqPHfY-Q33QuQ_fm0aLTwNGESBC7z1DejoZ0ZYMexSuMBCi2YY4",
        description: "동그란 모양에 입꼬리를 자극하는 가득한 육즙을 머금은, 씹는 맛이 극도로 부드럽고 촉촉한 정돈의 명불허전 안심 가츠.",
        category: "돈카츠"
      },
      {
        id: "jd-2",
        name: "풍미가득 등심 돈카츠",
        price: 14000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAIE-5oWK4Do-b8B79vCKVErV1_sKajt2ezndwup7u6RhbjStXqWjW0bNBF8X7x_T9TgJOjLbOCsToO6BUHM7YiIoGMipQz9b0wT7as_Hbe5Y8KYHIW04228hAL5jgwj_PMmJV_ky6LtuIxObye6KgrG7yX0yTfTWBG8RgXgPXkltGMEwKbqIN1gtZthdAWFrqFOppTqYYNX-kx9eI0VIJolBpY-TrNjiftCDmXfcHlN8--tPxrGerwzrOEPOdFFJzb9elfR9whXWu",
        description: "고소한 지방층과 탄탄하면서도 육즙 가득한 등심 고기의 밸런스가 최고를 이루어 깊은 버터 향이 감도는 정갈한 등심 가츠.",
        category: "돈카츠"
      }
    ],
    reviews: [
      {
        id: "r-jd-1",
        author: "한승우",
        department: "실용음악전공",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDRnbarD_jWjUIr9VSqEkvXc4E4mDQVNVzps-dyDl8Ywab2zCU6vcscixngpfHIFDx7LiQaoSc6PpfrlIlcDky-zhd5z-8G-xtyaUU3S-DLPTRI5R6zfOx1DbNq8oJFpg7-Aj1mvGxx8VaW7FF9PSLIzBhwfID4sojz-FjTc0u8e1HkpIZVFW84QVwzGEpRRZRRy3s4_vi3TsD2I21q9PwKzYYfEhRop9_JvzivZwVZDySi4e8KHCZdcChQbaDRT6mEHy6P0xRbXw8",
        rating: 5,
        content: "돈카츠를 정말 사랑하는데 평생 한 곳만 가라 하면 주저 없이 혜화 '정돈'입니다... 안심이 어쩜 이렇게 부드럽죠? 고기 잡내 하나 없이 솜사탕처럼 사르르 녹아 없어집니다. 레몬소금에 콕 찍어 드세요. 최고의 사치입니다.",
        date: "2026-05-20",
        recommendTags: ["안심돈카츠끝판왕", "레몬소금진리", "실용음악과초강추"],
        photo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWfPixTTjmSZBsgMJL0NJcVY1ovt_891-_v-G4ooObNg7QD6iRj6jvxzqOlXygoR9LMnCScRWMlUXFUb4mArzMsAa8SXwRDzn4VJFn4sihWGIBnPGzOiMWZFfPX4YTTBQ7vVZdYhEF33xbU4v3szxxO6IEmvhy6UeJLzbcp3evGQppnTzSTH-zCtOLt2YWcgMZZ2nNm7WvGfVW3SbZRH6gYI0xVQqOl9wv4K06Qh7XqKKPFYjtAnGZsCrl-PqtfqVZpRKoJd-coJe7"
      }
    ]
  },
  {
    id: "pizzeria-o",
    name: "핏제리아오 (Pizzeria O)",
    category: "양식 / 화덕 피자 & 파스타",
    rating: 4.6,
    bannerImage: "https://lh3.googleusercontent.com/aida/ADBb0uiX1MXskpitoOyN2kcyvgBOkUVLY_0I0z3XIZQefTrr9BaDoVp3sNaX59e_kUFRBK7JzWnr3CFQmJFnyKSIPU_CpOdNHFZsFm8O-HCHwyOMjzfoHZBWNXUW0m1mif7m9flGYzft-xSkM-Y6rQBzo3lx70L9yvQo8u0Hxf96EAYJ_h10tfOpCOhbixLluybH_SgjEQHviiwXzw2kNxHgxoQj5gJAZ_PeOElhxTA5BxwLOBDB1pm8VkUiTt72",
    mapImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuACA_akMZqzIqYMKEPc0Nl1ucvd00EOOFczBwIN9O1zNEUG9kF9QU23IRuDmXkcKl1oj2EqJP_YhcK10yJbw9_4MCQcYDoeQFiTOEv0zv2U_sfvsS8FLZZLwCytloDNpqry8-_0tnxaEc9sm7MCtyJnOAkqnuSPkpaCmCfwMb1mD2upnAXVGRSXV7ndUJH_zCee0zjKFTD5M565Wsdrt1UslrUofSF6t6hNRufSL8-BYEXtL0EisyXC169q1BVAPvx2Ya7dXfAQkqU-",
    description: "참나무 직화 가마 화덕에서 전통 이탈리아 방식으로 정성스럽게 구워내는 월드 피자 챔피언 최강 맛집. 시그니처 메뉴인 '오핏자'는 매장 유기농 농장에서 매일 아침 재배해 직송하는 아삭한 루꼴라와 리코타 치즈가 가득 얹혀 폭발적인 신선함을 자랑합니다.",
    studentBenefit: "테이블당 아메리카노 혹은 탄산음료 2회 리필 무료 증정 서비스 제공!",
    averagePrice: "18,000₩ ~ 24,000₩",
    distanceFromCampus: "혜화관 도보 6분",
    recommendTags: ["화덕피자끝판왕", "루꼴라폭포", "데이트코스", "인생파스타", "챔피언피자"],
    waitingTeams: 1,
    averageWaitTime: "5분",
    menu: [
      {
        id: "po-1",
        name: "오핏자 (O' Pizza)",
        price: 22000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMs_AKbRAVTSANmtMtQTbWZVFwhW3IoVe78gsJ7e85R-u4uCVD8zkifeTNqg1_m2sJbm2EXHT0NcvsBrfV-Y7QMrvRZ49YaJ_6hxsrdLPGbzVGFJBm7PO9T_DRM85YtgEweeBRyow2O8cCD1I433b-pH3gkAQlC5ttUi4Ziyi8qvjha9YMSXxLQOUaFSzLMmhJF45IAYJMZ8K94FVHuCCAn-psGkAwTuFGxaCxrQaofDI_LJFSKigyfAtfY076G8hm4xl7trWQ6qmI",
        description: "충남 당진의 자체 유기농 농장 루꼴라와 리코타 치즈, 매콤한 스파이시 잼의 환상 조합으로 만든 마스터피스 화덕 자존심 피자.",
        category: "피자"
      },
      {
        id: "po-2",
        name: "마르게리따 피자",
        price: 18500,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPiLnFXqDlfbO9bpPw05Rh_R2Z146Iee1wnhX6Dqji7I8VE5FJRta8vSC3Vf2Gd8OIrIWuNeXGu6OXAnjOl_3IYNWLK2Zj0V7fLbPRuV3v12VbnfSDMcn9p0Q_X3LDqct1TrgRsN4IQvK7bAOipwjyV5VevT9AgsAY1gTbx2e__UkaCBwOV2vNQcD7Jhp2l9fPBTuDqdGT0r6kbx3_G3xluup7alZl00jQPDM83QG6MSgriinnMAzG_0dEaOnkgaLd4a6VFYcv4wzu",
        description: "최고급 버팔로 모짜렐라 치즈, 생 바질, 신선 상큼한 산마르자노 토마토소스 고소함이 응축된 정통 나폴리 치즈 화덕 피자.",
        category: "피자"
      },
      {
        id: "po-3",
        name: "풍부한 향 트러플 카르보나라",
        price: 19000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGWpkdQMBorh2Xm6lC55VWgLzEfBLJ4GjIA6JTYXBrln68gR_sqr1J6R4wlJe61oKBFixiUi7FNsuPNmeAT_kEmoOM4AoYF_L8jXoAW_lXuKEG8B82QpqxwTMIePum3a0ZeH91x_DjTFsCSOROuuFO3ISMMN4kOG5J1OazwWYRSWO13bl7dL_flGB4GdC-ZGhQbzSIDRINHYtL4EpilMt7TeWgop6Fp3kpHpT7PIJX2AcFCJz03H2Io2Lhr44bBbJxnDMsHAmMMcyZ",
        description: "은은하고 고급스러운 블랙 트러플 페이스트에 반숙란 노른자와 듬뿍 올린 치즈, 오동통 버섯이 부드럽게 감기는 리치 파스타.",
        category: "파스타"
      }
    ],
    reviews: [
      {
        id: "r-po-1",
        author: "윤다은",
        department: "미용예술학부 (헤어디자인전공)",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhvHh0ilEQJr5zyDST6Eqxje-86Fhz4ZGnucxE8H-2SNntkLp5IZaA929jEHz2YcovSt0FyxR-5JpXFPLeMDQ9z600Nf6xkIX9ZUfV0122rc9KxStdk8lYdv89J3TiF3DVI93OCnTKP_-NNY5q86f-Yny42RFLxXKQKverrhb7Ea4suN6XjiDtfirgmaUevTR55ojLVQ45QtE5HXHyDxFzkJXyBbWLS06JFiC6nZuRRgFcwOWfyzmYZoaPlM2btOT1ntugjZNMlEp8",
        rating: 5,
        content: "여기 루꼴라 진짜 미쳤어요... 상자 째 쌓여있을 정도로 신선하고 향긋해요. 마르게리따 피자도 주욱 늘어나는 명품 리코타와 바질 페스토가 예술입니다. 피자 도우가 세상 쫄깃쫀득해서 크러스트 남김없이 싹 다 먹었어요!",
        date: "2026-05-15",
        recommendTags: ["인생화덕도우", "신선루꼴라", "헤어디자인과맛집"]
      }
    ]
  }
];
