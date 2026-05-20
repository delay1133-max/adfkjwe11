/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface Review {
  id: string;
  author: string;
  department: string; // e.g., '연기예술학과', '뷰티네일전공' (Jeonghwa Arts Uni departments)
  avatar: string;
  rating: number;
  content: string;
  date: string;
  recommendTags: string[];
  photo?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  bannerImage: string;
  mapImage: string;
  description: string;
  studentBenefit: string;
  averagePrice: string;
  distanceFromCampus: string; // e.g., "혜화관 도보 3분"
  recommendTags: string[];
  waitingTeams: number;
  averageWaitTime: string; // e.g., "15분"
  menu: MenuItem[];
  reviews: Review[];
}
