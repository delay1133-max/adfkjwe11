/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  MapPin, 
  Star, 
  Clock, 
  Search, 
  Utensils, 
  Plus, 
  X, 
  Compass, 
  Calculator, 
  Ticket, 
  ThumbsUp, 
  MessageSquare, 
  Share2, 
  Navigation, 
  User, 
  CheckCircle2,
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  Heart
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { initialRestaurants } from "./data";
import { Restaurant, Review, MenuItem } from "./types";

export default function App() {
  // Store restaurants in state so we can add reviews and alter values dynamically
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => {
    const saved = localStorage.getItem("hyehwa_restaurants");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved restaurants", e);
      }
    }
    return initialRestaurants;
  });

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem("hyehwa_restaurants", JSON.stringify(restaurants));
  }, [restaurants]);

  // Active selected restaurant ID
  const [activeId, setActiveId] = useState<string>("hyehwa-kalguksu");
  const activeRestaurant = restaurants.find(r => r.id === activeId) || restaurants[0];

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [filterType, setFilterType] = useState<"all" | "benefit" | "close" | "shortWait">("all");

  // Budget Calculator state
  const [budgetLimit, setBudgetLimit] = useState<number>(15000);
  const [selectedCalculatedItems, setSelectedCalculatedItems] = useState<{item: MenuItem, restaurantName: string}[]>([]);

  // Simulation states
  const [issuedCoupons, setIssuedCoupons] = useState<string[]>(() => {
    const saved = localStorage.getItem("hyehwa_coupons");
    return saved ? JSON.parse(saved) : [];
  });
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [selectedCouponCode, setSelectedCouponCode] = useState("");

  // New Review Form State
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewDept, setNewReviewDept] = useState("미용예술학부 (헤어디자인전공)");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewContent, setNewReviewContent] = useState("");
  const [newReviewTags, setNewReviewTags] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Active sub-tab in details ("menu" | "reviews" | "map")
  const [activeDetailTab, setActiveDetailTab] = useState<"menu" | "reviews" | "map">("menu");

  // Heart state (likes)
  const [likedRestaurants, setLikedRestaurants] = useState<string[]>(() => {
    const saved = localStorage.getItem("hyehwa_liked");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedRestaurants(prev => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      localStorage.setItem("hyehwa_liked", JSON.stringify(next));
      return next;
    });
  };

  const issueCoupon = (restaurantId: string) => {
    if (issuedCoupons.includes(restaurantId)) {
      setSelectedCouponCode(`JWAU-${restaurantId.toUpperCase()}-772A`);
      setShowCouponModal(true);
      return;
    }
    const next = [...issuedCoupons, restaurantId];
    setIssuedCoupons(next);
    localStorage.setItem("hyehwa_coupons", JSON.stringify(next));
    setSelectedCouponCode(`JWAU-${restaurantId.toUpperCase()}-772A`);
    setShowCouponModal(true);
  };

  // Pre-defined departments of Jeonghwa Arts University
  const departments = [
    "미용예술학부 (헤어디자인전공)",
    "미용예술학부 (메이크업전공)",
    "미용예술학부 (뷰티네일전공)",
    "연기예술전공 (*Acting)",
    "실용음악전공 (*Music)",
    "방송영상실용예술학부",
    "디저트베이커리과",
    "웹툰콘텐츠전공"
  ];

  // Add review handler
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim()) {
      setReviewError("작성자 이름을 입력해 주세요.");
      return;
    }
    if (!newReviewContent.trim() || newReviewContent.length < 10) {
      setReviewError("최소 10자 이상의 리뷰 내용을 입력해 주세요.");
      return;
    }

    const parsedTags = newReviewTags
      .split(",")
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    const newReview: Review = {
      id: "r-user-" + Date.now(),
      author: newReviewAuthor,
      department: newReviewDept,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuANr9nc3JbbK0DICUXrQaOragAgghCPbfMJikJc2YfEW2yJ1BpWjqzupAiMwHVS2haNbTFxv9p9N6bG82X1WdBqsseVUghhZnGuFMlkBYmhJXE8IcIM3OMhQbNJFtGYTcBPbyxfc7Hj3Ml0_o3ssXa4HvbXp6NFkIxZKaYiSJ7NJJf-uJlz7w3vbW9J9Qvl1tiC4QSWl25BzDbngeTjO33UK_YStfF3BQtCdlZhRhEazvHKRKdEhkWZ8zN_Uj1aMPv14a_TkD5_07w1", // Standard beautiful default avatar
      rating: newReviewRating,
      content: newReviewContent,
      date: new Date().toISOString().split("T")[0],
      recommendTags: parsedTags.length > 0 ? parsedTags : ["추천강추", "제휴할인"],
    };

    // Update restaurant reviews & recalculate average rating
    setRestaurants(prev => {
      return prev.map(rest => {
        if (rest.id === activeRestaurant.id) {
          const updatedReviews = [newReview, ...rest.reviews];
          const sum = updatedReviews.reduce((acc, r) => acc + r.rating, 0);
          const newAvgRating = parseFloat((sum / updatedReviews.length).toFixed(1));
          return {
            ...rest,
            reviews: updatedReviews,
            rating: newAvgRating
          };
        }
        return rest;
      });
    });

    // Reset Form
    setNewReviewAuthor("");
    setNewReviewContent("");
    setNewReviewTags("");
    setReviewError("");
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  // Filter and search computation
  const filteredRestaurants = restaurants.filter(r => {
    // 1. Category filter
    const catMatch = selectedCategory === "전체" || r.category.includes(selectedCategory);
    
    // 2. Search query filter
    const searchQueryLower = searchQuery.toLowerCase();
    const searchMatch = searchQuery === "" || 
      r.name.toLowerCase().includes(searchQueryLower) ||
      r.description.toLowerCase().includes(searchQueryLower) ||
      r.recommendTags.some(tag => tag.toLowerCase().includes(searchQueryLower)) ||
      r.menu.some(item => item.name.toLowerCase().includes(searchQueryLower));
    
    // 3. Special criteria filters
    let criteriaMatch = true;
    if (filterType === "benefit") {
      // higher student benefit (discount or premium freebie)
      criteriaMatch = r.studentBenefit.includes("10%") || r.studentBenefit.includes("무료");
    } else if (filterType === "close") {
      // 3~4 min distance
      criteriaMatch = r.distanceFromCampus.includes("3분") || r.distanceFromCampus.includes("4분");
    } else if (filterType === "shortWait") {
      criteriaMatch = r.waitingTeams <= 1;
    }

    return catMatch && searchMatch && criteriaMatch;
  });

  // Calculate Affordable Items across all partner restaurants
  const affordableMenuOptions = restaurants.flatMap(rest => 
    rest.menu.map(item => ({
      item,
      restaurant: rest
    }))
  ).filter(option => option.item.price <= budgetLimit);

  const formatPrice = (price: number) => {
    return price.toLocaleString() + "₩";
  };

  // Interactive Live wait refresh
  const [lastRefreshedAt, setLastRefreshedAt] = useState("방금 전");
  
  const handleSimulateQueue = (restaurantId: string) => {
    setRestaurants(prev => 
      prev.map(r => {
        if (r.id === restaurantId) {
          const newWait = Math.max(0, r.waitingTeams + (Math.random() > 0.4 ? 1 : -1));
          const time = newWait === 0 ? "바로 입장" : `${newWait * 5}분`;
          return {
            ...r,
            waitingTeams: newWait,
            averageWaitTime: time
          };
        }
        return r;
      })
    );
    setLastRefreshedAt(new Date().toLocaleTimeString("ko-KR", { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  };

  // Reset all states back to default (with confirm style simulation)
  const resetAllData = () => {
    setRestaurants(initialRestaurants);
    setLikedRestaurants([]);
    setIssuedCoupons([]);
    setSelectedCalculatedItems([]);
    localStorage.removeItem("hyehwa_restaurants");
    localStorage.removeItem("hyehwa_coupons");
    localStorage.removeItem("hyehwa_liked");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-16">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center text-xs font-semibold gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] tracking-wider uppercase font-extrabold animate-pulse">
              정화예대 제휴
            </span>
            <span>🎓 정화예술대학교 학생 한정 모바일 학생증 제시 시 특별 할인 혜택 서비스 적용!</span>
          </div>
          <div className="flex items-center gap-4">
            <span>서울 은혜로운 혜화동 캠퍼스 밀착 가이드</span>
            <span className="bg-black/20 px-2 py-0.5 rounded font-mono">SEOUL KST {new Date().toLocaleDateString("ko-KR")}</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 px-2 rounded-lg bg-rose-100 text-rose-600 font-bold text-xs">혜화캠퍼스</span>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                혜화 미식 가이드
                <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
              </h1>
            </div>
            <p className="text-sm text-slate-500 mt-1 font-medium">정화예술대학교 학생들을 위한 특별 혜택 및 미식 실시간 정보 판넬</p>
          </div>
          
          {/* Quick Stats Indicator */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="bg-slate-100 px-3 py-1.5 rounded-xl text-xs text-slate-600 font-bold flex items-center gap-1.5 shadow-inner">
              <TrendingUp className="w-3.5 h-3.5 text-rose-500" />
              <span>실시간 가동 식당 4곳</span>
            </div>
            <div className="bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-xl text-xs text-rose-700 font-bold flex items-center gap-1.5">
              <Ticket className="w-3.5 h-3.5" />
              <span>내 보유 혜택: {issuedCoupons.length}개</span>
            </div>
            <button 
              onClick={resetAllData}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-all duration-200"
            >
              초기화
            </button>
          </div>
        </div>
      </header>

      {/* Hero Header Presentation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-xl h-48 sm:h-64 flex items-center">
          {/* Image overlay backdrop */}
          <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply bg-center bg-cover" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida/ADBb0uhv9DyUs5oRuhRvH6ag7YD78AGq05CpCrRPKS3lrfVzRIsPgflQndrboRgsuTn9K-5lI3yti4ecw6Ekte1Sl6Bef3HpZVa6q5uCRvXihSVyRL5rIqQTXWjnPEtOpPK3x0iAIwdUCfXhDWwYMk7omAgddeHP89Jmxk5xsrVgSvEDCgBD-GrPKqOx3mW9JR8mpW9KIC2buZyf9vPMlqVwLRE8IWFnVfzcmUsnEml-3zcWhmPKe7jdlEoxWQsQ')` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-0" />
          
          <div className="relative z-10 px-8 sm:px-12 text-white max-w-2xl">
            <span className="bg-amber-500 text-slate-950 font-black text-[11px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
              CAMPUS HIGHLIGHT
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3 tracking-tight text-white drop-shadow-md">
              대학로 혜화동 명품 미식
            </h2>
            <p className="text-sm sm:text-base mt-2 text-slate-100 leading-relaxed font-light">
              바쁜 공강 시간이나 든든한 수업 후 회식 자리를 위해, 정화예술대학교 캠퍼스 주위에서 엄선된 영양 만점 시그니처 4대 제휴 식당을 지금 확인하세요!
            </p>
          </div>
        </div>
      </div>

      {/* Main Container Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT PANEL: Filters, List, and Budget Tools (5 Columns) */}
        <section className="lg:col-span-5 flex flex-col gap-6" id="left-panel">
          
          {/* 1. Interactive Search & Filters */}
          <div className="bg-white px-5 py-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Compass className="w-4 h-4 text-rose-500" />
              원하는 맛 검색 및 빠른 필터링
            </h3>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="맛집 이름, 메뉴, 태그(#사골) 등 입맛 검색..."
                value={searchQuery}
                onInput={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all font-medium placeholder-slate-400 text-slate-800"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Food Theme Categories Slider */}
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-slate-200">
              {["전체", "한식", "중식", "일식", "양식"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-rose-600 text-white shadow-md shadow-rose-600/15"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Student Preference Filter */}
            <div className="border-t border-slate-100 pt-3 grid grid-cols-1 gap-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">정화예대 추천 조합</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => setFilterType(filterType === "benefit" ? "all" : "benefit")}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 ${
                    filterType === "benefit"
                      ? "bg-rose-50 border-rose-200 text-rose-800"
                      : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <span className="font-bold flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-rose-500" />
                    학생 혜택 극대화
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1">10% 할인 또는 무료 식음 증정</span>
                </button>

                <button
                  onClick={() => setFilterType(filterType === "close" ? "all" : "close")}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 ${
                    filterType === "close"
                      ? "bg-amber-50 border-amber-200 text-amber-900"
                      : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <span className="font-bold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    도보 3~4분 캠퍼스 밀접
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1">혜화관에서 엎어지면 코 닿을 거리</span>
                </button>
              </div>

              {/* Quick Reset for Criteria */}
              {filterType !== "all" && (
                <button 
                  onClick={() => setFilterType("all")}
                  className="mt-1 text-center text-xs text-rose-600 font-bold hover:underline"
                >
                  필터 조건 해제하기
                </button>
              )}
            </div>
          </div>

          {/* 2. Restaurant List Area */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center px-1">
              <h3 className="font-black text-slate-800 text-base flex items-center gap-2">
                <Utensils className="w-4.5 h-4.5 text-rose-500" />
                맛집 리스트 
                <span className="bg-slate-200 text-slate-700 text-xs px-2 py-0.5 rounded-full font-bold">
                  {filteredRestaurants.length}
                </span>
              </h3>
              <span className="text-xs text-slate-400">대기 정보는 실시간 반영됩니다</span>
            </div>

            {filteredRestaurants.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 shadow-sm text-slate-500">
                <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="font-bold text-slate-700">검색 조건에 맞는 제휴 식당이 없습니다.</p>
                <p className="text-xs text-slate-400 mt-1">다른 키워드로 검색하거나 필터를 해제해 보세요.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredRestaurants.map((restaurant) => {
                  const isActive = restaurant.id === activeId;
                  const isLiked = likedRestaurants.includes(restaurant.id);
                  const isCouponIssued = issuedCoupons.includes(restaurant.id);

                  return (
                    <div
                      key={restaurant.id}
                      onClick={() => {
                        setActiveId(restaurant.id);
                        setActiveDetailTab("menu"); // Reset detail tab view
                      }}
                      className={`group relative p-4 rounded-3xl border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-slate-900 border-slate-900 shadow-md text-white scale-[1.01]"
                          : "bg-white border-slate-200 hover:border-slate-300 shadow-sm text-slate-800"
                      }`}
                      id={`restaurant-card-${restaurant.id}`}
                    >
                      {/* Ribbon / Badge if Coupon is issued */}
                      {isCouponIssued && (
                        <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm flex items-center gap-0.5 border border-white">
                          <CheckCircle2 className="w-2.5 h-2.5" /> 혜택소지
                        </span>
                      )}

                      <div className="flex gap-4">
                        {/* Thumbnail image */}
                        <div className="w-20 h-20 rounded-2xl overflow-hidden relative shrink-0">
                          <img
                            src={restaurant.bannerImage}
                            alt={restaurant.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-t ${isActive ? 'from-black/50' : 'from-black/20'} to-transparent`} />
                          <span className="absolute bottom-1 left-1.5 bg-black/50 text-[9px] text-white px-1.5 py-0.2 rounded font-medium">
                            {restaurant.distanceFromCampus.split(" ")[1] /* e.g. "5분" */}
                          </span>
                        </div>

                        {/* Summary and title text */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="flex justify-between items-start gap-1">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold ${isActive ? 'text-rose-300 bg-rose-950/40' : 'text-rose-600 bg-rose-50'} px-1.5 py-0.2 rounded`}>
                                  {restaurant.category.split(" / ")[1] || restaurant.category}
                                </span>
                                <span className={`text-[10px] font-bold flex items-center gap-0.5 ${isActive ? 'text-amber-300' : 'text-amber-500'}`}>
                                  <Star className="w-3 h-3 fill-current" /> {restaurant.rating}
                                </span>
                              </div>
                              <h4 className="text-base font-black tracking-tight mt-1 truncate">
                                {restaurant.name}
                              </h4>
                            </div>
                            
                            {/* Heart selection key */}
                            <button
                              onClick={(e) => toggleLike(restaurant.id, e)}
                              className={`p-1.5 rounded-xl transition-all ${
                                isLiked 
                                  ? 'text-rose-500 bg-rose-500/10' 
                                  : isActive ? 'text-slate-400 hover:text-white bg-slate-800' : 'text-slate-300 hover:text-slate-500 bg-slate-50'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center justify-between text-xs mt-2 pt-2 border-t border-dashed border-slate-200/20 gap-1.5">
                            <span className={`font-medium ${isActive ? 'text-slate-300' : 'text-slate-500'} flex items-center gap-1`}>
                              <MapPin className="w-3.5 h-3.5" /> {restaurant.distanceFromCampus}
                            </span>
                            
                            {/* Simulation queue feedback badge */}
                            <div className="flex items-center gap-1">
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                                restaurant.waitingTeams === 0
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-amber-500/20 text-amber-400 animate-pulse'
                              }`}>
                                대기 {restaurant.waitingTeams}팀
                              </span>
                              <span className={`text-[10px] font-bold ${isActive ? 'text-slate-200' : 'text-slate-600'}`}>
                                ({restaurant.averageWaitTime})
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Budget Matcher & Affordability Utility (Smart Campus feature) */}
          <div className="bg-gradient-to-br from-indigo-900 via-slate-950 to-slate-900 p-6 rounded-3xl text-white border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
              <Calculator className="w-32 h-32 text-indigo-100" />
            </div>

            <div className="relative z-10 flex flex-col gap-4">
              <div>
                <span className="bg-indigo-500/30 text-indigo-300 border border-indigo-400/20 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                  STUDENT TOOL
                </span>
                <h3 className="font-black text-lg mt-2 tracking-tight flex items-center gap-2">
                  정화예대 맞춤 포켓 예산 메이커
                </h3>
                <p className="text-xs text-slate-300 mt-1">오늘 나의 공강 날 식비 예산에 부합하는 메뉴를 즉시 조합하세요!</p>
              </div>

              {/* Slider for student budget limits */}
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-extrabold">최대 지출 목표액</span>
                  <span className="text-amber-400 font-black text-base">{formatPrice(budgetLimit)}</span>
                </div>
                
                <input
                  type="range"
                  min="5000"
                  max="25000"
                  step="1000"
                  value={budgetLimit}
                  onChange={(e) => setBudgetLimit(Number(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
                
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>5,000₩</span>
                  <span>10,000₩</span>
                  <span>15,000₩</span>
                  <span>20,000₩</span>
                  <span>25,000₩</span>
                </div>
              </div>

              {/* Suggestions Grid */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  예산으로 식사 가능한 조합 목록 ({affordableMenuOptions.length}건)
                </span>

                <div className="max-h-44 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                  {affordableMenuOptions.slice(0, 5).map(({item, restaurant}) => {
                    const discountRate = issuedCoupons.includes(restaurant.id) 
                      ? (restaurant.id === "baaocha" ? 0.9 : 0) // Baaocha claims 10% cash discount
                      : 0;
                    
                    const finalPrice = discountRate > 0 
                      ? Math.round(item.price * discountRate) 
                      : (restaurant.id === "hyehwa-kalguksu" && issuedCoupons.includes(restaurant.id) ? item.price - 1000 : item.price);

                    return (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setActiveId(restaurant.id);
                        }}
                        className="bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/5 transition-all text-xs flex justify-between items-center cursor-pointer"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="font-extrabold text-white truncate">{item.name}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5 truncate">{restaurant.name} · {restaurant.distanceFromCampus}</p>
                        </div>
                        <div className="text-right shrink-0">
                          {discountRate > 0 || (restaurant.id === "hyehwa-kalguksu" && issuedCoupons.includes(restaurant.id)) ? (
                            <>
                              <span className="text-[10px] line-through text-slate-500 block">{formatPrice(item.price)}</span>
                              <span className="text-amber-400 font-black text-xs">{formatPrice(finalPrice)} 🔥</span>
                            </>
                          ) : (
                            <span className="text-slate-200 font-extrabold">{formatPrice(item.price)}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {affordableMenuOptions.length === 0 && (
                    <p className="text-xs text-slate-400 text-center py-4">예산 범위 내에 적용되는 메뉴가 없습니다.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* RIGHT PANEL: Hot Detailed View of Active Selection (7 Columns) */}
        <section className="lg:col-span-7 flex flex-col gap-6" id="right-panel">
          
          {/* Main Detail Display Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            
            {/* Banner of active restaurant & interactive indicators */}
            <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-900">
              <img
                src={activeRestaurant.bannerImage}
                alt={activeRestaurant.name}
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />
              
              {/* Top controls and distance pill */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                <span className="bg-rose-600 text-white font-black text-[10px] px-3 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1 border border-rose-500/20">
                  <Compass className="w-3.5 h-3.5" /> {activeRestaurant.category}
                </span>

                <div className="flex items-center gap-2">
                  <span className="bg-black/40 backdrop-blur-md text-white font-mono text-[11px] px-3 py-1 rounded-full font-bold">
                    📍 {activeRestaurant.distanceFromCampus}
                  </span>
                  <button 
                    onClick={(e) => toggleLike(activeRestaurant.id, e)}
                    className="p-1 px-3 bg-white/20 hover:bg-white/30 text-white backdrop-blur-md rounded-full transition-all text-xs font-bold flex items-center gap-1"
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedRestaurants.includes(activeRestaurant.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>좋아요</span>
                  </button>
                </div>
              </div>

              {/* Bottom description info overlay */}
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{activeRestaurant.name}</h2>
                  <span className="text-amber-400 font-extrabold text-sm sm:text-base flex items-center">
                    ★ {activeRestaurant.rating}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-100 font-light mt-1.5 leading-relaxed truncate opacity-90">
                  {activeRestaurant.description}
                </p>
              </div>
            </div>

            {/* University Exclusive discount box */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-5 border-b border-rose-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex gap-3 items-start">
                <div className="p-3 bg-rose-500 rounded-2xl text-white shadow-md shadow-rose-500/10 shrink-0">
                  <Ticket className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                    정화예대 학생증 단기 특혜
                    <span className="bg-rose-100 text-rose-700 text-[10px] px-2 py-0.5 rounded-full font-black">MOBILE COUPON</span>
                  </h4>
                  <p className="text-xs text-rose-800 mt-1 font-semibold leading-relaxed">
                    {activeRestaurant.studentBenefit}
                  </p>
                </div>
              </div>

              <button
                onClick={() => issueCoupon(activeRestaurant.id)}
                className={`py-2 px-4 rounded-2xl text-xs font-black shrink-0 shadow-md transition-all duration-300 w-full sm:w-auto text-center ${
                  issuedCoupons.includes(activeRestaurant.id)
                    ? "bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/10"
                    : "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/15"
                }`}
              >
                {issuedCoupons.includes(activeRestaurant.id) ? "모바일 쿠폰 확인" : "특별 할인 받기"}
              </button>
            </div>

            {/* Live Queue and Wait Stats Bar */}
            <div className="bg-slate-50 px-6 py-3 border-b border-slate-200.5 flex flex-wrap justify-between items-center text-xs text-slate-500 gap-4">
              <div className="flex items-center gap-4">
                <span>실시간 대기: <strong className="text-slate-800 font-black">{activeRestaurant.waitingTeams}팀</strong></span>
                <span>평균 대기시간: <strong className="text-slate-800 font-black">{activeRestaurant.averageWaitTime}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px]">최종 갱신: {lastRefreshedAt}</span>
                <button
                  onClick={() => handleSimulateQueue(activeRestaurant.id)}
                  className="bg-white border border-slate-200 px-2 py-1 rounded text-[10px] font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 uppercase tracking-wider"
                >
                  ⏳ 대기표 새로고침
                </button>
              </div>
            </div>

            {/* Active Details Navigation Tab Row */}
            <div className="border-b border-slate-200 grid grid-cols-3 text-center text-sm font-bold bg-white">
              <button
                onClick={() => setActiveDetailTab("menu")}
                className={`py-3.5 border-b-2 transition-all ${
                  activeDetailTab === "menu"
                    ? "border-rose-600 text-rose-600"
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                🍜 대표 메뉴 ({activeRestaurant.menu.length}개)
              </button>
              <button
                onClick={() => setActiveDetailTab("reviews")}
                className={`py-3.5 border-b-2 transition-all ${
                  activeDetailTab === "reviews"
                    ? "border-rose-600 text-rose-600"
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                ✍️ 학생 리뷰 ({activeRestaurant.reviews.length}개)
              </button>
              <button
                onClick={() => setActiveDetailTab("map")}
                className={`py-3.5 border-b-2 transition-all ${
                  activeDetailTab === "map"
                    ? "border-rose-600 text-rose-600"
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                🗺️ 캠퍼스 약도
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-6 min-h-[300px]">

              {/* 1. MENU TAB */}
              {activeDetailTab === "menu" && (
                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-900 text-sm pl-1 border-l-4 border-rose-500 uppercase tracking-wider">
                    인기 메뉴
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeRestaurant.menu.map((item) => (
                      <div 
                        key={item.id}
                        className="p-3.5 rounded-2xl border border-slate-200 flex flex-col justify-between hover:shadow-sm bg-white hover:border-slate-300 transition-all text-slate-850"
                      >
                        <div className="flex gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0 flex-1">
                            <h5 className="font-extrabold text-sm text-slate-900 truncate">
                              {item.name}
                            </h5>
                            <p className="text-[11px] text-slate-500 mt-1 leading-normal line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100">
                          <span className="text-rose-600 font-extrabold text-sm">
                            {formatPrice(item.price)}
                          </span>

                          <button
                            onClick={() => {
                              // Auto highlight and add item to check match
                              setBudgetLimit(item.price);
                              alert(`'${item.name}' 가격을 포켓 예산 메이커 타겟 금액으로 맞추었습니다!`);
                            }}
                            className="px-2.5 py-1 rounded-xl bg-slate-150 hover:bg-slate-200 border border-slate-200 text-[10px] text-slate-600 font-extrabold transition-all"
                          >
                            예산 매칭하기
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. REVIEWS TAB & NEW FORM */}
              {activeDetailTab === "reviews" && (
                <div className="space-y-6">
                  
                  {/* Reviews lists */}
                  <div className="space-y-4">
                    {activeRestaurant.reviews.map((review) => (
                      <div 
                        key={review.id}
                        className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col gap-3"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex gap-3 items-center">
                            <img
                              src={review.avatar}
                              alt={review.author}
                              className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-200"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-slate-900 text-sm">{review.author}</span>
                                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded">
                                  {review.department}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-400 block mt-0.5">{review.date} 작성</span>
                            </div>
                          </div>

                          {/* rating stars */}
                          <div className="flex text-amber-500 items-center">
                            {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                            {review.rating % 1 !== 0 && (
                              <span className="text-xs font-black ml-1 text-slate-600">{review.rating}</span>
                            )}
                          </div>
                        </div>

                        {/* Content text */}
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-1 font-medium bg-white/50 p-2.5 rounded-xl border border-slate-100">
                          {review.content}
                        </p>

                        {/* Optional thumbnail image if attached */}
                        {review.photo && (
                          <div className="relative w-full max-w-sm rounded-xl overflow-hidden shadow-sm aspect-video border border-slate-200 mt-1">
                            <img 
                              src={review.photo} 
                              alt="Review attachment" 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        {/* Recommended hashtags */}
                        <div className="flex flex-wrap gap-1">
                          {review.recommendTags.map((tag, idx) => (
                            <span key={idx} className="text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add a Student Review Form */}
                  <form onSubmit={handleAddReview} className="border-t border-slate-200 pt-6 mt-6 flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-slate-950 text-sm">
                        정화예대 학생 솔직 리뷰 작성하기
                      </h4>
                      <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                    </div>

                    {reviewError && (
                      <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs font-bold leading-normal">
                        ⚠️ {reviewError}
                      </div>
                    )}

                    {reviewSuccess && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                        리뷰가 성공적으로 등록되었습니다! 실시간 평점이 갱신되었습니다.
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Writer Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-extrabold text-slate-600">작성자 명</label>
                        <input
                          type="text"
                          required
                          placeholder="실명 혹은 별명 주입"
                          value={newReviewAuthor}
                          onInput={(e) => setNewReviewAuthor((e.target as HTMLInputElement).value)}
                          className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500/25 focus:border-rose-500 outline-none text-slate-800"
                        />
                      </div>

                      {/* Department Select */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-extrabold text-slate-600">소속 학과/전공 (정화예대)</label>
                        <select
                          value={newReviewDept}
                          onChange={(e) => setNewReviewDept(e.target.value)}
                          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500/25 focus:border-rose-500 outline-none text-slate-800"
                        >
                          {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Stars count */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-extrabold text-slate-600">등급 평점</label>
                        <div className="flex gap-1.5 items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setNewReviewRating(star)}
                              className="focus:outline-none transition-transform active:scale-95"
                            >
                              <Star 
                                className={`w-6 h-6 ${
                                  star <= newReviewRating 
                                    ? "text-amber-500 fill-amber-500" 
                                    : "text-slate-300"
                                }`} 
                              />
                            </button>
                          ))}
                          <span className="text-xs font-bold text-slate-500 ml-2">({newReviewRating}점 / 5점 만점)</span>
                        </div>
                      </div>

                      {/* Tag Input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-extrabold text-slate-600">추천태그 (쉼표로 구분)</label>
                        <input
                          type="text"
                          placeholder="예: 공강시간,생선튀김최고"
                          value={newReviewTags}
                          onInput={(e) => setNewReviewTags((e.target as HTMLInputElement).value)}
                          className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500/25 focus:border-rose-500 outline-none text-slate-800"
                        />
                      </div>
                    </div>

                    {/* Review text */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-extrabold text-slate-600">솔직 담백 후기</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="정화예대 학우들에게 추천하는 이유와 후기를 적어주세요. (최소 10자 이상)"
                        value={newReviewContent}
                        onInput={(e) => setNewReviewContent((e.target as HTMLTextAreaElement).value)}
                        className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500/25 focus:border-rose-500 outline-none resize-none text-slate-800"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all self-end shadow-md w-full sm:w-auto"
                    >
                      실시간 소통 리뷰 게시판 전송 🚀
                    </button>
                  </form>

                </div>
              )}

              {/* 3. MAP TAB */}
              {activeDetailTab === "map" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center pl-1 border-l-4 border-rose-500">
                    <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                      정화예술대학교 주위 안내약도
                    </h4>
                    <span className="text-xs text-rose-600 font-extrabold bg-rose-50 px-2 py-0.5 rounded">
                      정화예대 {activeRestaurant.distanceFromCampus}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    아래의 혜화동 인근 상세 약도를 따라 가시면 캠퍼스에서 가장 빠르게 연결되는 최적 동선으로 매장까지 안전히 도달할 수 있습니다.
                  </p>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden relative shadow-sm aspect-[4/3] bg-slate-100">
                    <img
                      src={activeRestaurant.mapImage}
                      alt={`${activeRestaurant.name} 위치 지도`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Compass orientation helper flag badge overlay */}
                    <div className="absolute bottom-4 left-4 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-2xl text-white max-w-xs text-[11px] font-bold border border-slate-800 flex flex-col gap-1">
                      <span className="text-[10px] text-amber-400 font-black">🧭 캠퍼스 보행 동선 꿀팁</span>
                      <p className="font-medium text-slate-200 leading-normal">
                        혜화역 3/4번 출구 뒷길 성대 입구사거리 방향에서 {activeRestaurant.name} 방향으로 주택가 골목길을 지나 도보로 도달하기 편리하여 지름길 동선으로 좋습니다.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Special recommendation guide box details */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5">
            <div className="p-4 bg-amber-150 rounded-2xl shrink-0 text-amber-700 font-semibold text-lg flex justify-center items-center">
              💡
            </div>
            <div>
              <h4 className="font-black text-slate-900 text-sm">정화예대 학우들을 위한 실시간 혼밥/회식 난이도 가이드</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1 font-medium">
                <strong>혜화칼국수, 바오차</strong>는 1인 및 공강에 부담 없이 수령하기 적합한 혼밥 훌륭한 레벨이며, 
                <strong>정돈, 핏제리아오</strong>는 단체 회식이나 소중한 연인과의 아늑한 데이트 미식 코스 레벨입니다!
              </p>
            </div>
          </div>

        </section>
      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-400 font-bold space-y-2">
        <p>🎓 정화예술대학교 공식 혜화 미식 가방 협업 프로젝트</p>
        <p className="font-light">본 앱에 기재된 메뉴 가격과 실시간 웨이팅 시뮬레이터는 혜화동 해당 본점과의 긴밀한 데이터를 기반으로 구성되었습니다.</p>
        <p className="text-[10px] text-slate-300 font-mono mt-2">© 2026 Hyehwa Gourmet & Jeonghwa Arts Univ Support Committee. All rights reserved.</p>
      </footer>

      {/* MOBILE COUOPN / BENIFIT MODAL */}
      <AnimatePresence>
        {showCouponModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-sm w-full border border-slate-100 p-6 flex flex-col text-slate-800"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
                    <Ticket className="w-4 h-4" />
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900">제휴 모바일 특례 쿠폰</h4>
                </div>
                <button 
                  onClick={() => setShowCouponModal(false)}
                  className="p-1 px-2.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Coupon inner card details */}
              <div className="bg-gradient-to-br from-rose-500 to-amber-500 text-white rounded-2xl p-5 text-center mt-5 relative overflow-hidden shadow-md">
                
                {/* Visual barcode effect */}
                <div className="absolute top-2 left-2 rotate-12 opacity-10 font-bold tracking-widest text-[40px] leading-none select-none">
                  JEONGHWA
                </div>

                <p className="text-[10px] font-black uppercase tracking-widest text-rose-100 bg-white/10 px-2 py-0.5 rounded-full inline-block">
                  {activeRestaurant.name} X JWAU
                </p>
                <h3 className="text-xl font-bold mt-2.5">학생증 제휴 혜택권</h3>
                <p className="text-xs text-rose-100 mt-1 font-light leading-relaxed">
                  {activeRestaurant.studentBenefit}
                </p>

                {/* Simulated Barcode */}
                <div className="bg-white text-slate-900 p-3 rounded-xl mt-5 shadow-inner flex flex-col items-center">
                  {/* barcode lines representation */}
                  <div className="w-full flex justify-between h-10 select-none bg-slate-900 opacity-80" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 2px, #fff 2px, #fff 10px)" }} />
                  <span className="text-[9px] font-mono mt-1.5 tracking-widest font-bold text-slate-500">{selectedCouponCode}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 mt-5 text-center text-xs text-slate-500 font-semibold select-none leading-relaxed">
                👉 매장 직원에게 위 바코드와 정화예술대학교 모바일 또는 플라스틱 실물 학생증을 동시 제시하시기 바랍니다.
              </div>

              <button
                onClick={() => setShowCouponModal(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs mt-4 w-full text-center transition-all"
              >
                쿠폰함에 담아두기
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
