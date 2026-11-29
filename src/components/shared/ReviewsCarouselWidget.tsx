"use client";

import { useEffect, useRef, useId } from 'react';
import Script from 'next/script';

export default function ReviewsCarouselWidget() {
  const initialized = useRef(false);
  const uId = useId();
  const containerId = `reviewsio-carousel-widget-${uId.replace(/:/g, '')}`;

  useEffect(() => {
    const initWidget = () => {
      if (typeof window !== 'undefined' && (window as any).carouselInlineWidget && !initialized.current) {
        const container = document.getElementById(containerId);
        if (container) {
          container.innerHTML = ''; // Clear any fallback static content if present
          try {
            new (window as any).carouselInlineWidget(containerId, {
              /*Your REVIEWS.io account ID:*/
              store: 'mailplus.com.au',
              sku: '',
              lang: 'en',
              carousel_type: 'default',
              styles_carousel: 'CarouselWidget--withcards',

              /*Widget settings:*/
              options:{
                general:{
                  review_type: 'company, product',
                  min_reviews: '1',
                  max_reviews: '20',
                  address_format: 'CITY, COUNTRY',
                  enable_auto_scroll: 10000,
                  enable_pause_button: true,
                  enable_sorting: false,
                },
                header:{
                  /*Show overall rating stars*/
                  enable_overall_stars: false,
                  rating_decimal_places: 2,
                },
                reviews: {
                  enable_customer_name: true,
                  enable_customer_location: true,
                  enable_verified_badge: true,
                  enable_subscriber_badge: true,
                  enable_recommends_badge: true,
                  enable_photos: true,
                  enable_videos: true,
                  enable_review_date: true,
                  disable_same_customer: true,
                  min_review_percent: 4,
                  third_party_source: true,
                  hide_empty_reviews: true,
                  enable_product_name: true,
                  tags: "",
                  branch: "",
                  enable_branch_name: false,
                },
                popups: {
                  enable_review_popups:  true,
                  enable_helpful_buttons: true,
                  enable_helpful_count: true,
                  enable_share_buttons: true,
                },
              },
              translations: {
                verified_customer:  "Verified Customer",
              },
              styles:{
                '--base-font-size': '16px',
                '--base-maxwidth':'100%',

                /*Logo styles:*/
                '--reviewsio-logo-style':'var(--logo-hidden)',

                /*Star styles:*/
                '--common-star-color':'#FFB800',
                '--common-star-disabled-color':'rgba(0,0,0,0.25)',
                '--medium-star-size':'22px',
                '--small-star-size':'19px',
                '--x-small-star-size':'16px',
                '--x-small-star-display':'inline-flex',

                /*Header styles:*/
                '--header-order':'1',
                '--header-width':'160px',
                '--header-bg-start-color':'#00000000',
                '--header-bg-end-color':'#00000000',
                '--header-gradient-direction':'135deg',
                '--header-padding':'0.5em',
                '--header-border-width':'0px',
                '--header-border-color':'rgba(0,0,0,0.1)',
                '--header-border-radius':'0px',
                '--header-shadow-size':'0px',
                '--header-shadow-color':'rgba(0, 0, 0, 0.1)',

                /*Header content styles:*/
                '--header-star-color':'#FFB800',
                '--header-disabled-star-color':'rgba(0,0,0,0.25)',
                '--header-heading-text-color':'#0A3242',
                '--header-heading-font-size':'inherit',
                '--header-heading-font-weight':'inherit',
                '--header-heading-line-height':'inherit',
                '--header-heading-text-transform':'inherit',
                '--header-subheading-text-color':'inherit',
                '--header-subheading-font-size':'inherit',
                '--header-subheading-font-weight':'inherit',
                '--header-subheading-line-height':'inherit',
                '--header-subheading-text-transform':'inherit',

                /*Review item styles:*/
                '--item-maximum-columns':'5',
                '--item-background-start-color':'#FFFFFF',
                '--item-background-end-color':'#FFFFFF',
                '--item-gradient-direction':'135deg',
                '--item-padding':'26px',
                '--item-border-width':'0px',
                '--item-border-color':'rgba(0,0,0,0.1)',
                '--item-border-radius':'14px',
                '--item-shadow-size':'0 1px 2px rgba(10,50,66,.05), 0 0 0 1px rgba(10,50,66,.04)',
                '--item-shadow-color':'rgba(0,0,0,0.05)',

                /*Heading styles:*/
                '--heading-text-color':'#0A3242',
                '--heading-text-font-weight':'600',
                '--heading-text-font-family':'"DM Sans", sans-serif',
                '--heading-text-line-height':'1.4',
                '--heading-text-letter-spacing':'0',
                '--heading-text-transform':'none',

                /*Body text styles:*/
                '--body-text-color':'#14506B',
                '--body-text-font-weight':'400',
                '--body-text-font-family':'"DM Sans", sans-serif',
                '--body-text-line-height':'1.6',
                '--body-text-letter-spacing':'0',
                '--body-text-transform':'none',

                /*Scroll button styles:*/
                '--scroll-button-icon-color':'#0A3242',
                '--scroll-button-icon-size':'24px',
                '--scroll-button-bg-color':'#00000000',
                '--scroll-button-border-width':'0px',
                '--scroll-button-border-color':'rgba(0,0,0,0.1)',
                '--scroll-button-border-radius':'60px',
                '--scroll-button-shadow-size':'0px',
                '--scroll-button-shadow-color':'rgba(0,0,0,0.1)',
                '--scroll-button-horizontal-position':'0px',
                '--scroll-button-vertical-position':'0px',

                /*Badge styles:*/
                '--badge-icon-color':'#025D7C',
                '--badge-icon-font-size':'15px',
                '--badge-text-color':'#025D7C',
                '--badge-text-font-size':'inherit',
                '--badge-text-letter-spacing':'inherit',
                '--badge-text-transform':'inherit',

                /*Author styles:*/
                '--author-font-size':'13px',
                '--author-font-weight':'600',
                '--author-text-transform':'inherit',

                /*Product photo or review photo styles:*/
                '--photo-video-thumbnail-size':'60px',
                '--photo-video-thumbnail-border-radius':'0px',

                /*Popup styles:*/
                '--popup-backdrop-color':'rgba(0,0,0,0.75)',
                '--popup-color':'#ffffff',
                '--popup-star-color':'#FFB800',
                '--popup-disabled-star-color':'rgba(0,0,0,0.25)',
                '--popup-heading-text-color':'#0A3242',
                '--popup-body-text-color':'#14506B',
                '--popup-badge-icon-color':'#025D7C',
                '--popup-badge-icon-font-size':'19px',
                '--popup-badge-text-color':'#025D7C',
                '--popup-badge-text-font-size':'14px',
                '--popup-border-width':'0px',
                '--popup-border-color':'rgba(0,0,0,0.1)',
                '--popup-border-radius':'0px',
                '--popup-shadow-size':'0px',
                '--popup-shadow-color':'rgba(0,0,0,0.1)',
                '--popup-icon-color':'#0A3242',

                /*Tooltip styles:*/
                '--tooltip-bg-color':'#0E1311',
                '--tooltip-text-color':'#ffffff',
              },
            });
            initialized.current = true;
          } catch (err) {
            console.error('Failed to initialize Reviews.io carousel widget:', err);
          }
        }
      }
    };

    // Try to initialize immediately if script is loaded
    initWidget();

    // Check periodically until it is initialized
    const checkInterval = setInterval(() => {
      if (initialized.current) {
        clearInterval(checkInterval);
      } else {
        initWidget();
      }
    }, 100);

    return () => {
      clearInterval(checkInterval);
      initialized.current = false;
      if (typeof document !== 'undefined') {
        const popups = document.querySelectorAll(
          '.R-GlobalModal, .js-widgetModal, .js-modal-container, [id^="js-popup--"], .reviews-popup, [class*="reviews-popup"], [class*="reviewsio-"]'
        );
        popups.forEach(el => el.remove());
      }
    };
  }, [containerId]);

  return (
    <>
      <link rel="stylesheet" href="https://assets.reviews.io/css/widgets/carousel-widget.css?_t=2026062223" />
      <link rel="stylesheet" href="https://assets.reviews.io/iconfont/reviewsio-icons/style.css?_t=2026062223" />
      <Script 
        src="https://widget.reviews.io/carousel-inline-iframeless/dist.js?_t=2026062223"
        strategy="afterInteractive"
      />
      <div id={containerId}></div>
    </>
  );
}
