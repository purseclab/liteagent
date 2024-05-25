(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
const throttle = require('lodash/throttle');
!(() => {
  // DOM Events
  if (!window._mtm) {
    return;
  }
  /**
   * Set the config value to false and trigger any enqueued actions.
  *
  * This means the user is active and we may have enqueued lightweight actions
  * when this is the case.
  *
  * @returns {void}
  */
  const setUserActive = () => {
    window._mtm.debugger.log('mtm:activity', `User is now active ${new Date()}`);
    window._mtm.config.userIsInactive = false;
    window._mtm.triggers.triggerUserActiveQueue();
  };

  /**
   * Set the config value to true.
  *
  * This means the user is not inactive.
  *
  * @returns {void}
  */
  const setUserInactive = () => {
    window._mtm.config.userIsInactive = true;
    window._mtm.debugger
      .log('mtm:activity', `User no longer actively on page ${new Date()}`);
  };

  const detectionInterval = 60000;
  let activityTimer;
  /**
   * Reset the activity timer for when we parse the user.
   *
   * The lower the detectionInterval, the poorer the performance since the
   * function will execute infinitely often without throttles. At the moment
   * while it is possible to detect when a user is active, detecting if a user
   * is idle is not possible. IdleDetector API is not widely supported, and
   * requires user permission.
   *
   * We're basically just starting a timer every time a user triggers one of
   * the "active" events (mousemove, keypress, scroll). The timer only ends if
   * the user stops triggering the active events, and when that happens, they
   * are set to inactive.
   *
   * @returns {void}
   */
  const resetTimer = () => {
    clearTimeout(activityTimer);
    if (window._mtm.config.userIsInactive) {
      setUserActive();
    }
    //if twice the interval the user is inactive
    activityTimer = setTimeout(() => {
      setUserInactive();
    }, detectionInterval * 2);
  };

  /**
   * Wrap the resetTimer in a throttle function so that it doesn't fire too
   * often. No more than twice per detection interval suits these needs.
   */
  const throttledTimer = throttle(resetTimer, detectionInterval / 2);
  window.addEventListener('mousemove', throttledTimer);
  window.addEventListener('keypress', throttledTimer);
  window.addEventListener('scroll', throttledTimer);

})();

/* eslint-disable no-console */
// initialize Segment's analytics.js
!function(){
  var analytics = window.analytics = window.analytics || [];
  if (!analytics.initialize)
    if (analytics.invoked)
      window.console &&
        console.error &&
        console.error('Segment snippet included twice.');
    else {
      analytics.invoked = !0;
      analytics.methods = [
        'trackSubmit',
        'trackClick',
        'trackLink',
        'trackForm',
        'pageview',
        'identify',
        'reset',
        'group',
        'track',
        'ready',
        'alias',
        'debug',
        'page',
        'once',
        'off',
        'on',
      ];
      analytics.factory = function(t){
        return function(){
          var e = Array.prototype.slice.call(arguments);
          e.unshift(t);analytics.push(e);return analytics;
        };
      };
      for (var t = 0;t < analytics.methods.length;t++){
        var e = analytics.methods[t];
        analytics[e] = analytics.factory(e);
      }
      analytics.load = function(t, e){
        var n = document.createElement('script');
        n.type = 'text/javascript';
        n.async = !0;
        n.src = 'https://cs.moz.com/analytics.js/v1/' + t + '/analytics.min.js';
        n.onerror = function() {
          _mtm.debugger.log(
            'mtm:pre:analytics.js',
            'analytics.js failed to load'
          );
        };
        n.onload = _mtm.triggers.triggerSegmentLoaded;

        var a = document.getElementsByTagName('script')[0];
        a.parentNode.insertBefore(n, a);
        analytics._loadOptions = e;
      };
      analytics.SNIPPET_VERSION = '4.1.0';
    }
}();

/**
 * Polyfill CustomEvent for IE
 */
(function () {

  if (typeof window.CustomEvent === 'function') return false;
  /**
   * Polyfill for creating custom events in the browser
   * @param {Event} event the event to be handled
   * @param {Object} params extra config
   * @returns {Event} the event created
   */
  function CustomEvent (event, params) {
    params = params || { bubbles: false, cancelable: false, detail: null };
    var evt = document.createEvent('CustomEvent');
    evt.initCustomEvent(
      event,
      params.bubbles,
      params.cancelable,
      params.detail
    );
    return evt;
  }

  window.CustomEvent = CustomEvent;
})();

var ACCEPTED_ENVs = ['production', 'staging', 'development'];

if (ACCEPTED_ENVs.indexOf(_mtm.config.env)) {
  //TODO set env vars here
}

_mtm.config.root_domain = (() => {
  if (window._mtm.config.env.indexOf('dev') === 0) {
    return 'https://development.moz.com';
  }
  if (window._mtm.config.env.indexOf('prod') === 0) {
    return 'https://moz.com';
  }
  return 'https://staging.moz.com';
})();

_mtm.config.eventMaps = [
  /**
   * @namespace MozLocal
   */
  /**
    @name moz_user_app_local_location_purchase_clicked
    When a user purchases a location
    @memberof MozLocal
  */
  {
    'original': 'moz-inbound.forge.form-completed',
    'condition': function(data) {
      return window.location.pathname.startsWith('/checkout/local/review') &&
        data.properties.formName === 'checkout/summary/create/single';
    },
    'transform': 'moz_user_app_local_location_purchase_clicked',
    'integrations': {
      'Intercom': true,
    },
  },
  /**
    @name moz_user_hubspot_form_submitted_location_audit
    User submitted the Location Audit request form
    @memberof MozLocal
  */
  {
    'original': 'moz_user_hubspot_form_submitted_location-audit',
    'transform': 'moz_user_hubspot_form_submitted_location_audit',
  },
  /**
    @name moz_user_hubspot_form_submitted_location_audit
    User submitted the Location Audit request form
    @memberof MozLocal
  */
  {
    'original': 'moz-inbound.hsform.location-audit.submitted',
    'transform': 'moz_user_hubspot_form_submitted_location_audit',
  },
  /**
   * @namespace MozPro
   */
  /**
    @name moz_user_app_search_purchase_clicked
    When a user purchases Moz Pro (including freetrial)
    @memberof MozPro
   */
  {
    'original': 'moz-inbound.forge.form-completed',
    'condition': function(data) {
      return /\/checkout\/(freetrial|signup)/.test(window.location.pathname) &&
        data.properties.formName === 'checkout/summary/create/single';
    },
    'transform': 'moz_user_app_search_purchase_clicked',
  },
  /**
    @name moz_account_search_app_analytics_keywords_100percent
    When a Moz Pro subscripiton reaches 100% usage of their keywords. Account owner ID
    @memberof MozPro
   */
  {
    'original': 'moz-pro.keyword-limit-reached',
    'transform': 'moz_account_search_app_analytics_keywords_100percent',
    'account_owner_only': true,
    'integrations': {
      'Intercom': true,
    },
  },
  /**
    @name moz_account_search_app_analytics_campaigns_100percent
    When a Moz Pro subscripiton reaches 100% usage of their campaigns. Account owner ID
    @memberof MozPro
   */
  {
    'original': 'moz-pro.campaign-limit-reached',
    'transform': 'moz_account_search_app_analytics_campaigns_100percent',
    'account_owner_only': true,
    'integrations': {
      'Intercom': true,
    },
  },
  /**
    @name moz_user_app_search_campaigns_links_visited
    When a user visits the Moz Pro Links section
    @memberof MozPro
   */
  {
    'original': 'moz-pro.pro-campaign-links-visited',
    'transform': 'moz_user_app_search_campaigns_links_visited',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_search_campaign_created
    When a user creates a Moz Pro Campaign
    @memberof MozPro
   */
  {
    'original': 'moz-pro.competitors-step.finish-campaign-clicked',
    'transform': 'moz_user_app_search_campaign_created',
    'account_owner_only': false,
    'integrations': {
      'Intercom': true,
    },
  },
  /**
    @name moz_user_app_search_custom_report_created
    When a user creates a Moz Pro Custom Report
    @memberof MozPro
   */
  {
    'original': 'moz-pro.create-custom-report',
    'transform': 'moz_user_app_search_custom_report_created',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_search_links_explorer_searched
    When a user performs a search in Link Explorer
    @memberof MozPro
   */
  {
    'original': 'moz-pro.pro-links-explorer-search',
    'transform': 'moz_user_app_search_links_explorer_searched',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_search_questionnaire_completed
    User submitted Moz Pro post signup questionnaire
    @memberof MozPro
   */
  {
    'original': 'moz-pro.completed-signup-questionnaire',
    'transform': 'moz_user_app_search_questionnaire_completed',
    'properties': {
      'moz_user_search_signup_reason': function(e) {
        return e.properties.question;
      },
      'label': function(e) {
        return e.properties.question;
      },
    },
    'integrations': {
      'All': false,
      'HubSpot': true,
      'Google Analytics': true,
    },
  },
  /**
    @name moz_user_app_search_analytics_campaign_ga_connected
    User connected GA to their campaign
    @memberof MozPro
   */
  {
    'original': 'moz-pro.settings.ga-connected',
    'transform': 'moz_user_app_search_analytics_campaign_ga_connected',
  },
  /**
    @name moz_user_click_demo_cta
    User clicked one of the CTAs to book a demo from a subscribed account.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.banners.demo-signup-click',
    'transform': 'moz_user_click_demo_cta',
    'properties': {
      'label': function(e) {
        return 'app_walkthrough_' + e.properties.placement.replace(/\./g, '_');
      },
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_click_demo_cta
    User clicked one of the CTAs to book a demo from a trial countdown banner.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.banners.free-trial-demo-click',
    'transform': 'moz_user_click_demo_cta',
    'properties': {
      'label': function(e) {
        return 'app_countdown_' +
          e.properties.placement.replace(/\./g, '_');
      },
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_click_demo_cta
    User clicked the CTAs to book a demo from the onboarding To Do.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.did-it.todos.did',
    'condition': function(e) {
      return e.properties.key === 'scheduleWalkthrough';
    },
    'transform': 'moz_user_click_demo_cta',
    'properties': {
      'label': 'app_walkthrough_todo_onboarding',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_click_demo_cta
    User clicked one of the CTAs to book a demo from an empty campaign.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.banners.campaign-empty-state-demo-signup-click',
    'transform': 'moz_user_click_demo_cta',
    'properties': {
      'label': 'app_empty-campaign_banner_content',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_click_demo_cta
    User clicked the CTA to book a demo from the Moz.com/home tile.
    @memberof MozPro
   */
  {
    'original': 'home.click.link.walkthrough',
    'transform': 'moz_user_click_demo_cta',
    'properties': {
      'label': 'home_walkthrough_tile',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_click_demo_cta
    User clicked the CTAs to book a demo from Global Nav.
    @memberof MozPro
   */
  {
    'original': 'globalnav.click.link.walkthrough',
    'transform': 'moz_user_click_demo_cta',
    'properties': {
      'label': 'globalnav_walkthrough_link',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_questionnaire_completed
    User completed questionnaire step in welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.questionnaire-completed',
    'transform': 'moz_user_welcome_flow_questionnaire_completed',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_click_meet_now
    User clicked option to meet now during welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.meet-now-clicked',
    'transform': 'moz_user_welcome_flow_click_meet_now',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_click_schedule_meeting
    User clicked option to schedule meeting during welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.schedule-meeting-clicked',
    'transform': 'moz_user_welcome_flow_click_schedule_meeting',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_click_create_campaign
    User clicked option to go to campaign creation at the end of the welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.create-campaign-clicked',
    'transform': 'moz_user_welcome_flow_click_create_campaign',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_click_go_to_pro
    User clicked option to go to Pro home at the end of the welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.go-to-pro-clicked',
    'transform': 'moz_user_welcome_flow_click_go_to_pro',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_meeting_step_completed
    User completed meeting booking step in welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.next-step-clicked',
    'condition': function(e) { return e.properties.step === 1; },
    'transform': 'moz_user_welcome_flow_meeting_step_completed',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
    @name moz_user_welcome_flow_click_prev_to_lets_chat
    User clicked to move to back to the Lets Chat step in the welcome flow.
    @memberof MozPro
   */
  {
    'original': 'moz-pro.welcome.previous-step-clicked',
    'condition': function(e) { return e.properties.step === 2; },
    'transform': 'moz_user_welcome_flow_click_prev_to_lets_chat',
    'properties': {
      'label': 'A/B test January 2021',
      'category': 'Onboarding Events',
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
      'Intercom': false,
    },
  },
  /**
   * @namespace LMA
   */
  {
    /**
      @name moz_user_app_lma_beta_signup_clicked
      When a user submits the LMA beta form MozPro
      @memberof LMA
    */
    'original': 'moz-inbound.forge.form-completed',
    'condition': function(e) {
      return e.properties.formName === 'community/profile/with-lma-beta';
    },
    'transform': 'moz_user_app_lma_beta_signup_clicked',
    'integrations': {
      'All': false,
      'Google Analytics': true,
    },
  },
  /**
    @name moz_user_app_lma_competitor_comparison_toggle
    Toggle competitor comparison view
    @memberof LMA
  */
  {
    'original': 'local-search.lma.competitor-comparison-toggle',
    'transform': 'moz_user_app_lma_competitor_comparison_toggle',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_competitor_detail
    Drill down to specific competitor view
    @memberof LMA
  */
  {
    'original': 'local-search.lma.competitor-detail',
    'transform': 'moz_user_app_lma_competitor_detail',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_dashboard_drilldown_competitor
    Competitor drill down from site dashboard
    @memberof LMA
  */
  {
    'original': 'local-search.lma.dashboard-drilldown-competitor',
    'transform': 'moz_user_app_lma_dashboard_drilldown_competitor',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_dashboard_drilldown_keyword
    Keyword drill down from site dashboard
    @memberof LMA
  */
  {
    'original': 'local-search.lma.dashboard-drilldown-keyword',
    'transform': 'moz_user_app_lma_dashboard_drilldown_keyword',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_dashboard_drilldown_market
    Market drill down from site dashboard
    @memberof LMA
  */
  {
    'original': 'local-search.lma.dashboard-drilldown-market',
    'transform': 'moz_user_app_lma_dashboard_drilldown_market',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_keyword_added
    Add a keyword (post setup)
    @memberof LMA
  */
  {
    'original': 'local-search.lma.keyword-added',
    'transform': 'moz_user_app_lma_keyword_added',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_keyword_removed
    Remove a keyword (post setup)
    @memberof LMA
  */
  {
    'original': 'local-search.lma.keyword-removed',
    'transform': 'moz_user_app_lma_keyword_removed',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_map_interaction_pan
    Remove a keyword (post setup)
    @memberof LMA
  */
  {
    'original': 'local-search.lma.map-interaction-pan',
    'transform': 'moz_user_app_lma_map_interaction_pan',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_map_interaction_zoom
    Rankings map interaction (pan/zoom)
    @memberof LMA
  */
  {
    'original': 'local-search.lma.map-interaction-zoom',
    'transform': 'moz_user_app_lma_map_interaction_zoom',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_market_added
    Add a market (post setup)
    @memberof LMA
  */
  {
    'original': 'local-search.lma.market-added',
    'transform': 'moz_user_app_lma_market_added',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_market_movement_timeframe_changed
    Change market movement timeframe
    @memberof LMA
  */
  {
    'original': 'local-search.lma.market-movement-timeframe-changed',
    'transform': 'moz_user_app_lma_market_movement_timeframe_changed',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_market_removed
    Remove a market (post setup)
    @memberof LMA
  */
  {
    'original': 'local-search.lma.market-removed',
    'transform': 'moz_user_app_lma_market_removed',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_rankings_detail
    Drill down to specific market view
    @memberof LMA
  */
  {
    'original': 'local-search.lma.rankings-detail',
    'transform': 'moz_user_app_lma_rankings_detail',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_rankings_samples_expanded
    Expand multi-sample raw data
    @memberof LMA
  */
  {
    'original': 'local-search.lma.rankings-samples-expanded',
    'transform': 'moz_user_app_lma_rankings_samples_expanded',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_competitor_manual
    Defining competitors - Manual entry
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-competitor-manual',
    'transform': 'moz_user_app_lma_site_setup_competitor_manual',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_completed
    Finishing site setup flow
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-completed',
    'transform': 'moz_user_app_lma_site_setup_completed',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_domain_from_campaign
    Defining a Site via cross-system connection - Importing from a campaign
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-domain-from-campaign',
    'transform': 'moz_user_app_lma_site_setup_domain_from_campaign',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_domain_manual
    Defining a Site - Manual entry
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-domain-manual',
    'transform': 'moz_user_app_lma_site_setup_domain_manual',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_keywords_from_campaign
    Defining Keywords - From campaign keywords
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-keywords-from-campaign',
    'transform': 'moz_user_app_lma_site_setup_keywords_from_campaign',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_keywords_manual
    Defining Keywords - From campaign keywords
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-keywords-manual',
    'transform': 'moz_user_app_lma_site_setup_keywords_manual',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_market_bundle
    Defining markets - From pre-defined market list for setup
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-market-bundle',
    'transform': 'moz_user_app_lma_site_setup_market_bundle',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_market_manual_single
    Defining metrics - Manual entry
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-market-manual-single',
    'transform': 'moz_user_app_lma_site_setup_market_manual_single',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_site_setup_markets_from_campaign
    Defining markets - From campaign keyword vicinities
    @memberof LMA
  */
  {
    'original': 'local-search.lma.site-setup-markets-from-campaign',
    'transform': 'moz_user_app_lma_site_setup_markets_from_campaign',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_table_sort_interaction
    Rankings table interaction
    @memberof LMA
  */
  {
    'original': 'local-search.lma.table-sort-interaction',
    'transform': 'moz_user_app_lma_table_sort_interaction',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_tracking_competitor_add
    Track a competitor from SERP Competitors table
    @memberof LMA
  */
  {
    'original': 'local-search.lma.tracking-competitor-add',
    'transform': 'moz_user_app_lma_tracking_competitor_add',
    'account_owner_only': false,
  },
  /**
    @name moz_user_app_lma_tracking_competitor_edit
    Edit competitor information
    @memberof LMA
  */
  {
    'original': 'local-search.lma.tracking-competitor-edit',
    'transform': 'moz_user_app_lma_tracking_competitor_edit',
    'account_owner_only': false,
  },
  /**
    @name moz_account_local_search_demo_activated
    When a user starts their model home
    @memberof LMA
  */
  {
    'original': 'local-search.lma.demo-activated',
    'transform': 'moz_account_local_search_demo_activated',
    'account_owner_only': false,
  },
  /**
    @name moz_user_video_purchase_clicked
    When a user purchases a video
    @memberof LMA
  */
  {
    'original': 'moz-inbound.forge.form-completed',
    'condition': function(data) {
      return window.location.pathname.startsWith('/checkout/item') &&
        data.properties.formName === 'checkout/summary/create/single';
    },
    'transform': 'moz_user_video_purchase_clicked',
  },
  /**
   * @namespace Community
   */
  /**
    @name moz_user_app_community_signup_clicked
    When a user signs up for a free (community) account
    @memberof Community
  */
  {
    'original': 'moz-inbound.forge.form-completed',
    'condition': function(data) {
      return data.properties.formName === 'signup/community' &&
        !!data.properties.redirect;
    },
    'transform': 'moz_user_app_community_signup_clicked',
  },
  /**
   * @namespace Other
   */
  /**
    @name Experiment Viewed
    User viewed an A/B experiment
    @memberof Other
  */
  {
    'original': 'moz-pro.experiment-displayed',
    'transform': 'Experiment Viewed',
    'properties': {
      'experiment_id': function(e) { return e.properties.experimentId; },
      'variation_id': function(e) { return e.properties.variant; },
      'experiment_name': function(e) { return e.properties.experimentId; },
      'variation_name': function(e) { return e.properties.variant; },
    },
    'integrations': {
      'All': false,
    },
  },
  /**
    @name moz_user_app_cms_kwe_search_clicked
    User performed a KWE search from the CMS
    @memberof Other
  */
  {
    'original': 'moz-inbound.cms.keywordexplorer-form-clicked',
    'transform': 'moz_user_app_cms_kwe_search_clicked',
    'properties': {
      'label': function(e) { return e.properties.terms; },
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
    },
  },
  /**
    @name moz_user_app_cms_domain_analysis_search_clicked
    User performed a Domain Analysis search from the CMS
    @memberof Other
  */
  {
    'original': 'moz-inbound.cms.domainanalysis-form-clicked',
    'transform': 'moz_user_app_cms_domain_analysis_search_clicked',
    'properties': {
      'label': function(e) { return e.properties.terms; },
    },
    'integrations': {
      'All': false,
      'Google Analytics': true,
    },
  },
  /**
    @name Video Playback Completed
    Wistia video playback ended. Event value is the percent played.
    @memberof Other
  */
  {
    'original': 'Video Playback Completed',
    'transform': 'Video Playback Completed',
    'properties': {
      'label': function(e) { return e.properties.title; },
      'value': function(e) { return e.properties.position_percent; },
    },
    'integrations': {
      'All': false,
      'Segment.io': false,
      'Google Analytics': true,
    },
  },
];

/* eslint-disable no-console */
var debuggerActive = localStorage.getItem('mtm_debug') === 'enabled';
var debuggerConfig = {};
try {
  var debuggerConfigString = localStorage.getItem('mtm_debug_config');
  if (debuggerConfigString) {
    debuggerConfig = JSON.parse(debuggerConfigString);
  }
} catch (e) {
  debuggerConfig = {};
  //do nothing, if no config
}

/**
 * Check if the action should be logged
 * @param {String} action the action to check against the filter
 * @returns {Boolean} pass or fail the filter
 */
var checkFilter = function(action) {
  if (!debuggerActive) {
    return false;
  }
  var filter = debuggerConfig.filter;
  if (!filter) {
    //when there no filter, accept all messages
    return true;
  }
  if (filter instanceof RegExp) {
    return filter.test(action);
  }
  var filters = filter.split(',');
  for (var index = 0; index < filters.length; index++) {
    if (action.indexOf(filters[index]) >= 0) {
      return true;
    }
  }
  return false;
};

window._mtm = {
  config: window._mtm.config,
  debugger: {
    enable: function (debuggerEnabled, filter, config) {
      if (debuggerEnabled !== false) {
        localStorage.setItem('mtm_debug', 'enabled');
        localStorage.setItem('mtm_debug_config', JSON.stringify({
          config: config,
          filter: filter,
        }));
        if (checkFilter('segment')) {
          analytics.debug();
        } else {
          analytics.debug(false);
        }
        console.log('Debug mode enabled - please refresh the page');
      } else {
        analytics.debug(false);
        localStorage.setItem('mtm_debug', null);
      }
    },
    log: function(action, message) {
      if (checkFilter(action)) {
        console.log('%c' + action + '%c - ' + message, 'color: #89D6F3;', '');
      }
    },
    tagsExecuted: [],
  },
  events: [],
  helpers: {},
  tags: [],
  triggers: {},
};

(function(history){
  var pushState = history.pushState;
  history.pushState = function(state) {
    if (typeof history.onpushstate === 'function') {
      history.onpushstate({ state: state });
    }
    var pushStateEvent = new CustomEvent('pushstate', { detail: state });
    document.dispatchEvent(pushStateEvent);
    return pushState.apply(history, arguments);
  };
})(window.history);

/**
 * Map the event properties
 * The property value can be a function that optionally receives the data value
 * or it can be a string
 * returns th formatted event
 * - data
 * - eventMap
 * @param {Object} data from trackMozEvent
 * @return {Array} array of events to re-emit
 */
function applyEventMap(data, eventMap) {
  var eventName = eventMap.transform
  ? eventMap.transform
  : data.event;

  var properties = {};
  if (eventMap.properties) {
    for (var k in eventMap.properties) {
      var e = eventMap.properties[k];
      properties[k] = typeof e === 'function' ? e(data) : e;
    }
  }

  if (_mtm.helpers.isLoggedIn()) {
    properties.email = _mtm.helpers.getUser().email;
  }

  var formattedEvent = {
    'event': eventName,
    'options': {
      'integrations': Object.assign({
        'All': true,
        'Intercom': false,
      }, eventMap.integrations || {}),
      'properties': properties,
    },
  };
  return formattedEvent;
}

/**
 * Determines if the client should fire any track events.  Returns an array
 * of objects with the following properties:
 * - event
 * - properties
 * - options
 * @param {Object} data from trackMozEvent
 * @return {Array} array of events to re-emit
 */
function mapEvent(data) {
  return _mtm.config.eventMaps
    .filter(function(e) {
      // Ignore spacing characters
      return e.original.replace(/[^a-z0-9]/ig, '') === data.event.replace(/[^a-z0-9]/ig, '');
    })
    .reduce(function(response, eventMap) {
      var formattedEvent = applyEventMap(data, eventMap);
      var user = _mtm.helpers.getUser();

      if (!eventMap.account_owner_only) {
      // This is pretty common for some tools that do not require login
      // to try.
        if (!_mtm.helpers.isLoggedIn()) {
          return response;
        }
      }

      if (eventMap.condition && !eventMap.condition(data)) {
        return response;
      }

      // If this needs to be sent as the account owner, and that is not the
      // active user - send it server-side.
      if (eventMap.account_owner_only && !_mtm.helpers.isAccountAdmin()) {
        _mtm.debugger.log('mtm:pre:track', 'account_owner_only');

        if (!user) {
          return response;
        }

        var url = 'https://' + (_mtm.helpers.isProduction() ? 'moz.com' : 'staging.moz.com') + '/webhooks/track/event';

        var trackEvent = {
          event: formattedEvent.event,
          user_id: user.account.owner_id,
          meta: formattedEvent.properties || {},
        }

        trackEvent.meta.integrations = formattedEvent.options.integrations;

        _mtm.helpers.request(url, {
          method: "POST",
          body: trackEvent,
        }, function(err) {
          if (err) {
            return console.error(err);
          }
        });
      } else {
        response.push(formattedEvent);
      }
      return response;
    }, []);
}

/**
 * Generic event tracking function
 * Allows product team to send internal application data
 * And BI team to map that to their own tracking spec
 *
 * Can either be invoked as:
 * - trackMozEvent(e, cb)
 * - trackMozEvent(e, props, cb)
 * - trackMozEvent(e, props, options, cb)
 *
 * @param {String} e The event name to emit.
 * @param {Object} [props] Optional properties to attach to the event.
 * @param {Object} [options] Optional options to pass directly to Segment's
 *                           track call.
 * @param {Boolean} [options.preformatted] If set to true, the event will
 *                                         be sent to segment without mapping.
 * @param {Function} cb Optional callback function.  Provides the ability to
 *                      ensure that requests are send before a page redirect.
 * @return {void}
 */
window.trackMozEvent = function(e, props, options, cb) {
  var analytics = window.analytics;

  // Consistently allow optional parameters along with a callback function -
  // just like we do below with options.
  if (typeof props === "function") {
    cb = props;
    props = {};
  }

  props = props || {};

  // Options was added after the API was documented to be
  // trackMozEvent(e, props, cb) - so we detect if someone uses it in that
  // format and update the callback appropriately.  This is consistent with how
  // Javascript traditionally has handled callback methods.
  if (typeof options === "function") {
    cb = options;
    options = {};
  }

  options = options || {}

  // To ensure pages don't get stuck waiting for a result we always want to
  // call the callback.  The `analytics.track` calls simply use a timeout of
  // 300ms for their callbacks - rather than chaining all of those callbacks
  // together we will just use a single timeout to match the logic.cb
  //
  // However, we are using a timeout of 1000ms to be safe and ensure tracking
  // calls can fire on even slower connections.
  if (typeof cb === "function") {
    setTimeout(cb, 1000);
  }

  if (_mtm.helpers.isDevelopment()) {
    return _mtm.debugger.log('mtm:track:event', e, props);
  }

  if (options && options.preformatted === true) {
    // Preformatted events should not have any additional properties added or
    // go through event mapping - they are sent directly to Segment.

    // Remove any unnecessary / internal only options before sending payload.
    var cleanOptions = Object.assign({}, options);
    delete cleanOptions.preformatted;

    analytics.track(e, props, cleanOptions);
    _mtm.triggers.triggerSupportedEvent(e, props, cleanOptions);
    return;
  }

  var user = _mtm.helpers.getUser();

  if (user) {
    props.account_id = _mtm.helpers.get(user,
      ['account', 'id']
    );
  }

  // Fire original named event to Segment only
  analytics.track(e, props, {
    'integrations': {
      'All': false,
      'Intercom': false,
    },
  });

  var supportedEvents = mapEvent({
    'event': e,
    'properties': props,
  });
  if (supportedEvents) {
    // Fire track() for events we get back in the response
    // @TODO we should be waiting for all these to complete before firing cb()
    supportedEvents.forEach(function(item) {

      // Only send events to Intercom for Moz Pro
      if (!_mtm.helpers.hasIntercom()) {
        item.options = item.options || {};
        item.options.integrations = item.options.integrations || {};
        item.options.integrations.Intercom = false;
      }

      analytics.track(item.event, item.properties, item.options);
      _mtm.triggers.triggerSupportedEvent(
        item.event,
        item.properties,
        item.options
      );
    });
  }
};

/**
 * Generic page tracking function. This provides a simple proxy for Product
 * pages to log page loads without requiring them to check for and load the
 * Segment analytics library.
 * You can pass in any arguments that you would use for the Analytics.js
 * page function.
 * @see https://segment.com/docs/sources/website/analytics.js/#page
 * @param {Object} options You can pass in any arguments that you would use for the Analytics.js
 * page function.
 * @param {Function} cb the callback function for after trackMozPage is done
 * @return {void}
 */
window.trackMozPage = function(/*options, cb*/) {
  // eslint-disable-next-line no-console
  console.warn('trackMozPage is deprecated.');
};

/**
 * Generic page tracking function. This provides a simple proxy for Product
 * pages to log page loads without requiring them to check for and load the
 * Segment analytics library.
 * You can pass in any arguments that you would use for the Analytics.js
 * page function.
 * @see https://segment.com/docs/sources/website/analytics.js/#page
 * @param {String} pageName the name of the page
 * @param {Object} config any other data to be passed along, defaults pageData to _mtm.config
 * page function.
 * @param {Function} cb the callback function for after trackMozPage is done
 * @return {void}
 */
window._mtm.trackMozPage = function(pageName, config, cb) {
  if (!config.pageData) {
    config.pageData = {
      env: _mtm.config.env,
      service: _mtm.config.service,
      team: _mtm.config.team,
    };
  }
  if (cb && {}.toString.call(cb) === '[object Function]') {
    setTimeout(cb, 300);
  }

  var campaignId = _mtm.helpers.get(window, ['activeCampaign', 'campaign_id']);
  if (campaignId) {
    config.pageData.pro_campaign_id = campaignId;

    // If campaignId changed, fire an identify also
    if (campaignId !== analytics.user().traits().pro_campaign_id) {
      analytics.identify({ pro_campaign_id: campaignId });
    }
  }
  if (config.category) {
    analytics.page(config.category, pageName, config.pageData);
  } else {
    analytics.page(pageName, config.pageData);
  }
};

/**
 * Generic error tracking function
 * Allows teams to send error events
 * @param {Object} props Properties to be send along
 * @param {String} props.message Required. The error message
 * @param {String} props.service The service from which the error is originating
 * @param {String} props.team The team that owns the service
 * @param {String} props.url A url
 * @param {Object} props.data Useful information for debugging the user's issue.
 * @param {String} props.category An error category. Can be used for grouping errors.
 * @param {String} props.identifier Can be any identifier to associate with the event.
 * @param {Function} cb Optional callback function.  Provides the ability to
 *                      ensure that requests are sent before a page redirect.
 * @return {void}
 */
window.trackMozError = function(props, cb) {
  // With sendBeacon we don't have to wait to fire cb().
  // @TOOD should we console.warn?
  if (cb && {}.toString.call(cb) === '[object Function]') {
    cb();
  }

  if (!props.message) {
    // should we use debugger?
    // eslint-disable-next-line no-console
    return console.error('trackMozError: Must include a message');
  }

  ['service', 'team', 'page'].forEach(function(k) {
    props[k] = props[k] || _mtm.config[k];
  });

  if (!props.url) {
    props.url = window.location.href;
  }

  _mtm.triggers.segmentLoaded(function() {
    if (typeof analytics.user === 'function') {
      const user = analytics.user();
      props.session_id = user.anonymousId();
      props.user_id = user.id();
    }
    var url = 'https://' + (_mtm.helpers.isProduction() ? 'moz.com' : 'staging.moz.com') + '/webhooks/track/error';

    _mtm.helpers.request(url, {
      method: "POST",
      body: props,
    }, function(err) {
      if (err) {
        return cb(err);
      }
    });
  });
};

/**
 * Persist Google Optimize cookie in localStorage
 */
(function() {
  var key = '_gaexp';
  var val = localStorage.getItem(key);
  var cookie = document.cookie.match(new RegExp(key + '=(.+?)(;|$)'));

  if (cookie) {
    if (!val || val !== cookie[1]) {
      // Store cookie in localStorage
      localStorage.setItem(key, cookie[1]);
    }
  } else if (val) {
    // Set cookie to localStorage
    document.cookie = key + '=' + val;
  }
})();

_mtm.helpers.mapEvent = mapEvent;

/* eslint-disable no-console */
window._satellite = {
  getVar: function() {
    console.warn('_satellite.getVar is deprecated.');
  },
  pageBottom: function() {
    console.warn('_satellite.pageBottom is deprecated');
  },
  track: function() {
    console.warn('_satellite.track is deprecated.');
  },
};

window._mtm.helpers.isUserActive = () => {
  return !window._mtm.config.userIsInactive;
};

/**
 * Adds a class to the `<html>` element that hides the page until the Optimize
 * container is loaded and the experiment is ready. Once Optimize is ready
 * (or 4 seconds has passed), the class is removed from the `<html>` element
 * and the page becomes visible again.
 * @category helper
 * @returns {void}
 * @from https://developers.google.com/optimize
 */
var asyncHide = function() {
  return (function(a, s, y, n, c, h, i, d, e) {
    var style = document.createElement('style');
    document.head.appendChild(style);
    style.sheet.insertRule('.async-hide { opacity: 0 !important}');

    // Adds a class (defaulting to 'async-hide') to the <html> element.
    s.className += ' ' + y;

    // Keeps track of the exact time that the snippet executes.
    h.start = 1*new Date;

    // Creates a function and assigns it to a local variable `i` as well as
    // the `end` property of the Optimize container object. Once Optimize is
    // loaded it will call this function, which will remove the 'async-hide'
    // class from the <html> element, causing the page to become visible again.
    h.end = i = function() {
      _mtm.debugger.log('mtm:helpers:asyncHide', 'end');
      s.className = s.className.replace(RegExp(' ?' + y), '');
    };

    // Initalizes the dataLayer as an empty array if it's not already initialized
    // and assigns the passed Optimize container object to the dataLayer's `hide`
    // property. This makes the function defined above accessible globally at the
    // path `window.dataLayer.hide.end`, so it can be called by Optimize.
    (a[n] = a[n] || []).hide = h;

    // Creates a timeout that will call the page-showing function after the
    // timeout amount (defaulting to 4 seconds), in the event that Optimize has
    // not already loaded. This ensures your page will not stay hidden in the
    // event that Optimize takes too long to load.
    setTimeout(function() {
      i();
      h.end = null
    }, c);
    h.timeout = c;
  })(
      window, // The initial value for local variable `a`.
      document.documentElement, // {HTMLHtmlElement} s The <html> element.
      'async-hide', // {string} y The name of the class used to hide the <html> element.
      'dataLayer', // {string} n The name of property that references the dataLayer object.
      4000, // {number} c The max time (in milliseconds) the page will be hidden.
      _mtm.helpers.isProduction() ? {'GTM-NCDDFRJ': true} : {'GTM-PWJ8R77': true} // {Object} h An object whose keys are Optimize container IDs.
  );
}

 _mtm.helpers.asyncHide = asyncHide;



/**
 * Get a cookie by it's key name
 * _mtm.helpers.cookie.get
 * from: https://stackoverflow.com/a/15724300
 * @param {String} name the name of the cookie to find
 * @return {String} the value of the cookie
 */
var cookie_get = function(name) {
  var value = '; ' + document.cookie;
  var parts = value.split('; ' + name + '=');
  if (parts.length === 2) {
    return parts.pop().split(';').shift();
  }
};

/**
 * Remove a cookie by it's key name
 * _mtm.helpers.cookie.remove
 * @param {name} name the name of the cookie to find
 * @return {void}
 */
var cookie_remove = function(name) {
  document.cookie =
    name + '=; domain=moz.com; ' +
    'expires=Thu, 01 Jan 1970 00:00:01 GMT;';
};

_mtm.helpers.cookie = {
  get: cookie_get,
  remove: cookie_remove,
};

/**
 * Determines if the current env of the page is Production
 * @returns {boolean} true if prod
 */
var isProduction = function() {
  return window._mtm.config.env.indexOf('prod') === 0;
};

_mtm.helpers.isProduction = isProduction;

/**
 * Determines if the current env of the page is Dev
 * @returns {boolean} true if dev
 */
var isDevelopment = function() {
  return window._mtm.config.env.indexOf('dev') === 0;
};

_mtm.helpers.isDevelopment = isDevelopment;

/**
 * Helper when we want to know which domain based on the env. We don't want to
 * rely on globalnav's hosts because that usage is deprecated, and this isn't
 * globalnav.
 *
 * @returns {string} the base domain
 */
_mtm.helpers.getMozDomain = () => _mtm.config.root_domain;

const xss = require('xss');

/**
 * Given a message, show an alert on the page at the given element. This will override all inner elements of that particular element.
 * It will append the appropriate bootstrap classes as well for (alerts)[https://getbootstrap.com/docs/4.0/components/alerts/]
 * @param {HTMLSelector} selector selector for the element to add the message to
 * @param {String} message the message to send to the page
 * @param {String} type the alert type (primary, danger, warning, etc)
 * @param {String} extraClasses css classes to add in addition to the alert classes
 * @returns {Boolean} true if message is displayed
 */
var flashMessage = function(selector, message, type, extraClasses) {
  var validTypes = {
    danger: true,
    primary: true,
    success: true,
    warning: true,
  };
  var element = document.querySelector(selector);
  if (!element) {
    _mtm.debugger.log(
      'mtm:helpers:flashMessage',
      'No element for flash message found'
    );
    return false;

  }
  if (!message) {
    _mtm.debugger.log(
      'mtm:helpers:flashMessage',
      'No message for flash message found'
    );
    return false;
  }
  if (validTypes[type]) {
    var className = 'alert alert-' + type;
    if (extraClasses) {
      className += ' ' + extraClasses;
    }
    element.className = className;
  }
  element.innerHTML = xss(message);
  return true;
};

_mtm.helpers.flashMessage = flashMessage;

/**
 * Given an object, traverse the path to the nested property.
 * This functions similar to _.get but requires an array, instead of a string
 * @param {Object} obj the object to nest into
 * @param {Array<String>} path the path to traverse
 * @returns {*} the requested property in the object, or null
 */
var get = function(obj, path) {
  if (!obj) {
    return null;
  }
  return path.reduce(function(xs, x) {
    return xs && xs[x]
      ? xs[x]
      : null;
  }, obj);
};

_mtm.helpers.get = get;

var isPage = function(path) {
  if (path instanceof RegExp) {
    return path.test(window.location.pathname);
  }
  return window.location.pathname.indexOf(path) === 0;
};

_mtm.helpers.isPage = isPage;


/**
 * Load HTML from a url and insert it into the page
 * @param {HTMLSelector} selector - the HTML selector to insert the HTML into
 * @param {String} url - the URL to get the HTML from
 * @category helper
 * @returns {void}
 */
var loadHTML = function(selector, url) {
  var request = new XMLHttpRequest();
  if (!url.includes('moz.com')) {
    _mtm.debugger.log(
      'mtm:helpers:loadHTML', 'Invalid URL being loaded - ' + url
    );
    return;
  }
  request.open('GET', url, true);

  request.onload = function() {
    if (request.status >= 200 && request.status < 400) {
      var resp = request.responseText;

      document.querySelector(selector).innerHTML = resp;
    }
  };

  request.send();
};

_mtm.helpers.loadHTML = loadHTML;

/**
 * Load a script on to the current page
 * @param {URL} src the origin of the script to load
 * @param {boolean} module if the type of this script is a module
 * @returns {HTMLElement} the script element
 */
var loadScript = function (src, module = false) {
  var script = document.createElement('script');
  script.src = src;
  if (module) {
    script.type = 'module';
  }
  document.body.appendChild(script);
  return script;
};

_mtm.helpers.loadScript = loadScript;

/**
 * Watches for new DOM elements that match $selector or a specific $attribute change
 * @param {HTMLSelector} selector the HTML element to watch
 * @param {Object} attributes the attributes to watch
 * @param {Function} cb the callback function once a change happens
 * @category helper
 * @returns {void}
 */
var onDomChange = function(selector, attributes, cb) {
  var observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.type === 'attributes') {
        cb(mutation.target);
      } else {
        mutation.addedNodes.forEach(function(addedNode) {
          if (addedNode.matches && addedNode.matches(selector)) {
            cb(addedNode);
          }
        });
      }
    });
  });


  observer.observe(document.documentElement, {
    attributeFilter: attributes,
    childList: true,
    subtree: true,
  });

  // call observer.disconnect() when needed
  return observer;
};

window._mtm.helpers.onDomChange = onDomChange;

/**
 * Makes a request of type application/json and parses the JSON response
 * @param {URL} url request endpoint
 * @param {Object} config options for the request
 * @param {Boolean} config.withCredentials pass credentials to the object
 * @param {Object} config.body the request body
 * @param {String} config.method the request method (defaults to GET if none passed)
 * @param {Function} cb once request is DONE
 * Callback has two arguments
 * @param {Error} error if the request fails, send back an error object
 * @param {Object} result the resulting body of the request
 * @category helper
 * @returns {void}
 */
var request = function(url, config, cb) {
  config = config || {};
  var xhr = new XMLHttpRequest();
  var requestSuccess = false;
  var waitTime = 1000;
  if (config.timeout) {
    waitTime = config.timeout;
  }
  var timeout = setTimeout(function() {
    if (!requestSuccess) {
      cb(new Error('Request Timeout'));
    }
  }, waitTime);
  xhr.open(
    config.method || 'GET',
    url,
    true
  );
  xhr.setRequestHeader('Content-type', 'application/json');
  xhr.withCredentials = config.withCredentials || false;
  xhr.onreadystatechange = function() {
    if (xhr.readyState === XMLHttpRequest.DONE) {
      if (cb && {}.toString.call(cb) === '[object Function]') {
        var res = {};
        var error = null;
        try {
          res = JSON.parse(xhr.responseText);
        } catch (err) {
          error = new Error('Invalid JSON response');
        }
        if (xhr.status !== 200) {
          error = res;
          res = null;
        }
        requestSuccess = true;
        clearTimeout(timeout);
        cb(error, res);
      }
    }
  };
  xhr.send(JSON.stringify(config.body));
};

_mtm.helpers.request = request;

/**
 * A asynchronous fetch request method intended to provide similar functionality
 * to _mtm.helpers.request.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/API/fetch
 * @param url The URL to make a request to.
 * @param config Any additional config needed to pass to the fetch function.
 * @returns {Promise<Response>}
 */
_mtm.helpers.requestAsync = async (url, config = {}) => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
  }
  config.credentials = config.credentials || 'include';
  config.method = config.method || 'GET';
  config.headers = {
    ...defaultHeaders,
    ...config.headers
  };
  return await fetch(url, config);
}

/**
 * A helper to do an async jsonRPC request.
 *
 * @param {string} url The URL of the jsonRPC endpoint
 * @param {string} actionReference Dot.case action reference for jsonRPC call
 * @param {Object} data The jsonRPC data payload sent to server
 * @returns Promise<Response.result>
 */
_mtm.helpers.runJsonrpcAction = async (url, actionReference, data) => {
  const jsonRpcPayload = {
    id: _mtm.helpers.uuid(),
    jsonrpc: "2.0",
    method: actionReference,
    params: {
      data,
    },
  };
  try {
    const response = await _mtm.helpers.requestAsync(url, {
      body: JSON.stringify(jsonRpcPayload),
      credentials: "include",
      method: "POST",
      mode: "cors",
    });

    const body = await response.json();

    if (body.error !== undefined) {
      throw new Error(body.error);
    }
    if (body.result === undefined) {
      throw new Error("Response returned empty result")
    }
    return body.result;
  } catch (error) {
    throw new Error(error.message);
  }
}


/**
 * Function for saving the session after fetching from moz service.
 *
 * Any use of window._mgn globalnav namespace should be considered deprecated
 * and subject to change in the figure. After all uses are removed, this portion
 * can be removed as well.
 * @category private
 * @see https://github.com/seomoz/arbiter/blob/main/objects.md#Arbiter.Components.Output.module_SessionObject
 * @param {object|null} session The session object defined by Arbiter documentation.
 * @returns {*|boolean} Return the value we just saved.
 */
function setSession(session) {
  window.mozSession = session || false;
  // Deprecated, set for backward compatibility
  window._mgn = window._mgn || {};
  window._mgn.user = window.mozSession;
  return window.mozSession;
}

/**
 * Sets the _mgn.urls to be the set of URLs.
 * Forge, gateway_script, gateway_stylesheet, script, gateway_scripts,
 * gateway_stylesheets.
 *
 * @param {object} urls
 *   An object of urls.
 *
 * @return {object} The same object of urls
 */
function setUrls(urls) {
  window._mgn = window._mgn || {};
  window._mgn.urls = urls;
  return urls;
}

/**
 * Sets the _mgn.hosts to be the set of URLs.
 *
 * @param {object} hosts
 *   An object of urls.
 *
 * @return {object} The same object of urls
 */
function setHosts(hosts) {
  window._mgn = window._mgn || {};
  window._mgn.hosts = hosts;
  return hosts;
}

/**
 * Fetch the session from the Moz service and save it for future use.
 *
 * @category private
 * @see https://github.com/seomoz/arbiter/blob/main/objects.md#Arbiter.Components.Output.module_SessionObject
 * @returns {Promise<*|false>} A promise to return the user property of the response.
 */
async function fetchSession() {
  let baseURL = _mtm.helpers.isProduction() ? 'https://moz.com' : 'https://staging.moz.com';
  baseURL = _mtm.helpers.isDevelopment() ? 'https://development.moz.com' : baseURL;
  const response = await _mtm.helpers.requestAsync(baseURL + '/svc/session');
  const result = await response.json();
  setUrls(_mtm.helpers.get(result, ['urls']));
  setHosts(_mtm.helpers.get(result, ['hosts']));
  return setSession(_mtm.helpers.get(result, ['user']));
}

var sessionPromise = null;

/**
 * A function to use to get the current browser session (logged-in or logged-out
 * ) as well as the properties of this user if they are available.
 *
 * This helper can be called multiple times in sequence and will only make a
 * request to the Moz Service once.
 *
 * @category helper
 * @see https://github.com/seomoz/arbiter/blob/main/objects.md#Arbiter.Components.Output.module_SessionObject
 * @returns {Promise<*|false>} A promise to return the SessionObject (if has mozauth) else false.
 */
_mtm.helpers.getSession = async () => {
  let user = _mtm.helpers.get(window,
    [
      'mozSession',
    ]
  );
  if (user !== null) {
    return user;
  }
  if (!sessionPromise) {
    sessionPromise = fetchSession();
    const session = await sessionPromise;
    return setSession(session);
  }
  return await sessionPromise;
};

/**
 * Get the current user session.
 *
 * This method is still present to be api compliant with possible existing uses
 * and should not be used in the future.
 * @category deprecated
 * @deprecated use _mtm.helpers.getSession().
 * @param {function} callback the callback function to call when done with the
 *   current session as its parameter.
 * @returns {void}
 */
async function fetchCurrentUser(callback) {
  try {
    const session = await window._mtm.helpers.getSession();
    callback(null, session);
  } catch (e) {
    callback(e);
  }
}

window._mtm.helpers.fetchCurrentUser = fetchCurrentUser;


/**
 * Grabs the user from _mgn
 * @category helper
 * @returns {Object} the user object
 */
var getUser = function() {
  return _mtm.helpers.get(window,
    [
      'mozSession',
    ]
  );
};

_mtm.helpers.getUser = getUser;

/**
 * Check if the session is logged in.
 *
 * @param {object|false} session The current session object
 * @returns {boolean} true/false the session is logged in
 */
function isLoggedInCheck(session) {
  return !!session;
}

/**
 * Sync Check if the session is logged in.
 *
 * @deprecated Use _mtm.helpers.isLoggedInAsync
 * @returns {boolean} true/false the session is logged in
 */
_mtm.helpers.isLoggedIn = function() {
  return isLoggedInCheck(_mtm.helpers.getUser());
};

/**
 * Async Check if the session is logged in.
 *
 * @returns {Promise<boolean>} true/false the session is logged in
 */
_mtm.helpers.isLoggedInAsync = async function() {
  return isLoggedInCheck(await _mtm.helpers.getSession());
};

/**
 * Check if the session has active pro subscription.
 *
 * @param {object|false} session The current session object
 * @returns {boolean} true/false the session has active pro subscription
 */
function isProCheck(session) {
  return _mtm.helpers.get(session,
    [
      'account',
      'products',
      'search',
      'status',
    ]
  ) === 'active';
}

/**
 * Sync check if the session has active pro subscription.
 *
 * @deprecated Use _mtm.helpers.isProAsync
 * @returns {boolean} true/false the session has active pro subscription
 */
_mtm.helpers.isPro = function() {
  return isProCheck(_mtm.helpers.getUser());
};

/**
 * Async check if the session has active pro subscription.
 *
 * @returns {boolean} true/false the session has active pro subscription
 */
_mtm.helpers.isProAsync = async function() {
  return isProCheck(await _mtm.helpers.getSession());
};

/**
 * Check if the session has Moz Local
 *
 * @param {object|false} session The current session object
 * @returns {boolean} true/false the session has Moz Local
 */
function isLocalCheck(session) {
  return _mtm.helpers.get(session,
    [
      'account',
      'products',
      'local',
      'status',
    ]
  ) === 'active';
}

/**
 * Sync check if the session has Moz Local
 *
 * @deprecated Use _mtm.helpers.isLoggedInAsync
 * @returns {boolean} true/false the session has Moz Local
 */
_mtm.helpers.isLocal = function() {
  return isLocalCheck(_mtm.helpers.getUser());
};

/**
 * Async check if the session has Moz Local
 *
 * @returns {boolean} true/false the session has Moz Local
 */
_mtm.helpers.isLocalAsync = async function() {
  return isLocalCheck(await _mtm.helpers.getSession());
};

/**
 * Check if the user has a managed Moz Local subscription
 * @returns {Boolean} true if user has a managed local sub
 */
var isLocalManaged = function() {
  var user = _mtm.helpers.getUser();
  return _mtm.helpers.get(user,
    [
      'account_services',
      'local',
      'limits',
      'managed',
    ]
  ) === 1;
};

_mtm.helpers.isLocalManaged = isLocalManaged;

/**
 * Check if the user has migrated from the old Moz Local
 * @returns {Boolean} true if user migrated from old local
 */
var isLocalMigrated = function() {
  var user = _mtm.helpers.getUser();
  return !!_mtm.helpers.get(user,
    [
      'account_services',
      'local',
      'limits',
      'migration_complete_at',
    ]
  );
};

_mtm.helpers.isLocalMigrated = isLocalMigrated;

/**
 * Check if the user has LMA
 * @returns {Boolean} true if user has LMA
 */
var isLMA = function() {
  var user = _mtm.helpers.getUser();
  return !!_mtm.helpers.get(user,
    [
      'account_services',
      'search',
      'limits',
      'local_search',
    ]
  );
};

_mtm.helpers.isLMA = isLMA;

/**
 * Check if the user is a mozzer/admin or sudo'd
 * @returns {Boolean} true if user is admin
 */
var isAdmin = function() {
  var user = _mtm.helpers.getUser();
  return user && !!(user.admin || user.admin_id);
};

_mtm.helpers.isAdmin = isAdmin;

/**
 * Check if the current user is the admin of an account (for moz admin, see isAdmin)
 * @returns {Boolean} true if user is admin of an account
 */
var isAccountAdmin = function() {
  var user = _mtm.helpers.getUser();
  if (!user) {
    return false;
  }
  for (var i = 0; i < user.accounts.length; i++) {
    var account = user.accounts[i];

    // User owns an account with Pro
    if (account.owner_id === window._mgn.user.id &&
      account.products.indexOf('search') !== -1) {
      return true;
    }

    // User has "account access" to this account to make seat changes, etc.
    if (account.products.indexOf('account') !== -1) {
      return true;
    }
  }
  return false;
};

_mtm.helpers.isAccountAdmin = isAccountAdmin;

/**
 * Check if user has access to any subscription
 * @returns {Boolean} true if user is subscriber
 */
var isSubscriber = function() {
  var user = _mtm.helpers.getUser();
  if (!user) {
    return false;
  }
  for (var i = 0; i < user.accounts.length; i++) {
    if (user.accounts[i].products.indexOf('search') !== -1 ||
        user.accounts[i].products.indexOf('api') !== -1 ||
        user.accounts[i].products.indexOf('local') !== -1) {
      return true;
    }
  }
};

_mtm.helpers.isAccountOwner = function() {
  var user = _mtm.helpers.getUser();
  if (!user) {
    return false;
  }
  for (var i = 0; i < user.accounts.length; i++) {
    if (user.accounts[i].owner_id === window._mgn.user.id) {
      return true;
    }
  }
};

_mtm.helpers.isSubscriber = isSubscriber;

/**
 * Check if the current user is in a freetrial
 * @returns {Boolean} true if user is in freetrial
 */
var isFreetrialer = function() {
  var user = _mtm.helpers.getUser();
  if (!_mtm.helpers.isPro()) {
    return false;
  }
  var expires = _mtm.helpers.get(user, [
    'account',
    'products',
    'search',
    'trial_expires_at',
  ]);
  var expireDate = expires * 1000;
  return new Date(expireDate) > new Date();
};

_mtm.helpers.isFreetrialer = isFreetrialer;

/**
 * User data should be sent to Intercom
 * @returns {Boolean}
 */
var hasIntercom = function() {
  var user = _mtm.helpers.getUser();
  return _mtm.helpers.isPro() &&
    user.account_services.search.level !== 'pro_student' &&
    _mtm.config.team == 'moz-pro'
};

_mtm.helpers.hasIntercom = hasIntercom;

/**
 * Same function Segment uses: https://gist.github.com/982883
 * @param {String} a placeholder - see gist for more
 * @returns {String} Returns a random v4 UUID of the form xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
 */
var uuid = function b(a){
  return a ? (a ^ Math.random() * 16 >> a / 4).toString(16) : ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, b);
};

_mtm.helpers.uuid = uuid;

_mtm.tags.push({
  name: 'Bento integration',
  description: 'Initializes Bento - https://docs.trybento.co/docs/getting-started/installation',
  condition: function (execute) {
    if (!_mtm.helpers.isDevelopment()) {
      execute();
    }
  },
  execute: function () {
    _mtm.triggers.initial(function () {
      _mtm.helpers.loadScript('https://assets.trybento.co/bento-embed.js', true);
    });
    _mtm.triggers.session(function (session) {
      if (session && _mtm.helpers.isPro()) {
        window.bentoSettings = {
          appId: '0e225e50-cc2f-4151-9f85-871c163ea867',
          account: {
            id: session.account.id.toString(),
            name: session.display_name,
          },
          accountUser: {
            id: session.id.toString(),
            fullName: session.full_name,
            email: session.email,
          },
        };

        window.Bento && window.Bento.initialize();
      }
    });
  },
});

_mtm.tags.push({
  name: 'Bizzabo Events',
  description: '\
    Listens for events being sent from the Bizzabo iframe \
    and forwards them to Segment \
  ',
  condition: function(execute) {
    if (_mtm.helpers.isPage('/mozcon/register')) {
      execute();
    }
  },
  execute: function() {
    var origins = ['https://accounts.bizzabo.com'];

    window.addEventListener('message', function(e) {
      if (origins.indexOf(e.origin) === -1) { return; }

      if (_mtm.helpers.get(e, ['data', 'type']) === 'trackMozEvent') {
        trackMozEvent(e.data.name);
      }
    }, false);
  },
});

const clientToken = {
  production: '7NmTzgDoQs',
};

_mtm.tags.push({
  name: 'Candu integration',
  description: 'Initializes Candu - https://developers.candu.ai/docs/getting-started',
  condition: function (execute) {
    if (!_mtm.helpers.isDevelopment()) {
      execute();
    }
  },
  execute: function () {
    _mtm.triggers.initial(function () {
      _mtm.helpers.loadScript(`https://cdn.candu.ai/sdk/latest/candu.umd.js?token=${clientToken.production}`, false);
    });
    _mtm.triggers.session(function (session) {
      if (session && _mtm.helpers.isPro()) {
        const canduSettings = {
          clientToken: clientToken.production,
          userId: session.id.toString(),
        };

        window.Candu && window.Candu.init(canduSettings);
      }
    });
  },
});

_mtm.tags.push({
  name: 'Flash Message',
  description: 'Checks for flash message cookie and displays message',
  condition: function(execute) {
    _mtm.triggers.initial(function() {
      if (document.cookie.indexOf('moz_flash_message=') >= 0) {
        execute();
      }
    });
  },
  execute: function() {
    var cookie = _mtm.helpers.cookie.get('moz_flash_message');
    if (!cookie) {
      return;
    }
    var messageAndType = cookie.split('__FM_SPLIT__');
    //js is terrible
    var messageWithoutPlus = messageAndType[0].replace(/\+/g, '%20');
    var message = decodeURIComponent(messageWithoutPlus);
    var type = 'info';
    if (messageAndType.length > 1) {
      type = messageAndType[1];
    }
    if (_mtm.helpers.flashMessage('#flashMessage', message, type)) {
      _mtm.helpers.cookie.remove('moz_flash_message');
    }
  },
});

_mtm.tags.push({
  name: 'GTM user data',
  description: 'Pushes user data for GTM',
  condition: function(execute) {
    _mtm.triggers.segmentLoaded(function() {
      _mtm.triggers.user(function() {
        if (_mtm.helpers.isLoggedIn()) {
          execute();
        }
      });
    });
  },
  execute: function() {
    window.dataLayer = window.dataLayer || []
    var user = _mtm.helpers.getUser();
    window.dataLayer.push({
      account: user.account,
      account_services: user.account_services,
      accounts: user.accounts,
      admin: user.admin,
      display_name: user.display_name,
      email: user.email,
      full_name: user.full_name,
      id: user.id,
      isPro: _mtm.helpers.isPro(),
      isLocal: _mtm.helpers.isLocal(),
      isLocalManaged: _mtm.helpers.isLocalManaged(),
      isLMA: _mtm.helpers.isLMA(),
      isAdmin: _mtm.helpers.isAdmin(),
      isSubscriber: _mtm.helpers.isSubscriber(),
      isAccountOwner: _mtm.helpers.isAccountOwner(),
      isFreetrialer: _mtm.helpers.isFreetrialer(),
      qa_access_level: user.qa_access_level,
    });
  },
});

var siteIds = {
  production: 330237,
  staging: 142476,
};

// Build custom data object
var buildLoData = function() {
  var user = _mtm.helpers.getUser();
  if (!user || _mtm.helpers.isAdmin()) {
    return {};
  }

  var data = {
    'name': user.full_name,
    'email': user.email,
    'user_id': user.id,
    'mozpoints': user.mozpoints,
    'pro_plan': _mtm.helpers.isPro()
      ? user.account.products.search.name
      : null,
    'local_locations': _mtm.helpers.isLocal() ? user.local_push : null,
    'is_owner': _mtm.helpers.isAccountAdmin(),
    'is_lma': _mtm.helpers.isLMA(),
  };
  return data;
};

// Returns true if the visitor's random sample number is within the given ratio
var sampleVisitor = function(ratio) {
  var n = localStorage.getItem('lo_sample');
  if (n === null) {
    n = Math.random();
    localStorage.setItem('lo_sample', n);
  }
  return n <= ratio;
};

var addClasses = function(el) {
  el.classList.add('lo_sensitive');
};

// Process initial DOM
document.querySelectorAll('[data-sensitive]').forEach(addClasses);

_mtm.tags.push({
  name: 'Lucky Orange',
  description: 'Loads Lucky Orange (https://www.luckyorange.com/) onto the page',
  condition: function(execute) {
    _mtm.triggers.user(function() {

      // Always run for admins for heatmaps to work, but exclude them from tracking
      if(_mtm.helpers.isAdmin()) {
        if(document.cookie.indexOf('_global_lucky_opt_out') == -1) {
          document.cookie = '_global_lucky_opt_out=1';
        }
        return execute()
      }

      // Always track RPT apps
      if (_mtm.config.team == 'rpt') {
        return execute();
      }

      // Don't track bots
      if (/(bot|google|baidu|bing|msn|teoma|slurp|yandex)/i.test(navigator.userAgent)) {
        return;
      }

      // Don't track India
      if (navigator && /.*IN$/.test(navigator.language)) {
        return;
      }

      // Don't track dev envs
      if (_mtm.helpers.isDevelopment()) {
        return;
      }

      // Always track certain URLs
      if (/\/(checkout|subscriptions|account|notifications|email)/.test(window.location.pathname)) {
        if (sampleVisitor(0.10)) {
          return execute();
        }
      }

      // Sample 10% for some URLs
      if (/\/(products|lander|moz-pro-free-trial)/.test(window.location.pathname)) {
        if (sampleVisitor(0.10)) {
          return execute();
        }
      }

      // Customer; sample 10% of visitors
      if (_mtm.helpers.isSubscriber()) {
        if (sampleVisitor(0.10)) {
          return execute();
        }
      }

      // Non-customer; sample 1% of visitors
      if (sampleVisitor(0.01)) {
        return execute();
      }
    });
  },

  execute: function() {
    // Watch for DOM changes
    _mtm.helpers.onDomChange(
      '[data-sensitive]',
      ['data-sensitive'],
      addClasses
    );
    var data = buildLoData();

    // Load LO snippet
    window._loq = window._loq || [];

    // Custom user data
    window._loq.push(['custom', data]);

    // Tag the recording
    if (_mtm.helpers.isFreetrialer()) {
      window._loq.push(['tag', 'Pro Freetrialer']);
    } else if (_mtm.helpers.isAccountAdmin()) {
      window._loq.push(['tag', 'Pro Vested']);
    }

    if (_mtm.helpers.isLocal()) {
      window._loq.push(['tag', 'Local Customer']);
    }

    if (_mtm.helpers.isLMA()) {
      window._loq.push(['tag', 'LMA Customer']);
    }

    // Send supported events as tags
    _mtm.triggers.supportedEvent(function(event, props) {
      if (event === 'Experiment Viewed') {
        event = [
          'Experiment',
          props.experiment_name,
          props.variation_name,
        ].join(': ');
      }
      window._loq = window._loq || [];
      window._loq.push(['tag', event]);
    });

    window.__lo_site_id = _mtm.helpers.isProduction()
      ? siteIds['production']
      : siteIds['staging'];
    _mtm.helpers.loadScript('https://d10lpsik1i8c69.cloudfront.net/w.js');

  },
});

_mtm.tags.push({
  name: 'NodeBB Alert/Modal',
  description: 'Fires an error event when an alert is shown in Q&A (NodeBB)',
  condition: function(execute) {
    _mtm.helpers.onDomChange('.bootbox', [], execute)
  },
  execute: function(el) {
    var body = el.querySelector('.bootbox-body')
    if(body && body.innerText.includes('error')) {
      var props = {
        message: el.querySelector('.bootbox-body').innerText
      }
      if(props.message.startsWith('[')) {
        // Message is nodebb i18n key, send as category as well
        props.category = props.message
      }
      trackMozError(props)
    } else {
      _mtm.debugger.log('mtm:tags:nodebb', 'no alert body');
    }
  },
});

const LONG_CLIENTSIDE_POLL = 5 * 60 * 1000;
const SHORT_CLIENTSIDE_POLL = 20 * 1000;

/**
 * Periodically (once a minute) retrieve pending track messages from Gateway and
 * send them to trackMozEvent.
 *
 * Includes debounce logic with localStorage to avoid running more than once
 * per minute if open on multiple tabs.
 *
 * @param  {Object} session The session data.
 * @return {void} void
 */
var pollClientsideTracking = function (session) {
  // For users who _just_ signed up, we want to capture their events as soon as
  // possible.  So for anyone who has a created_at for any product in the last
  // 10 minutes, we will poll every 20 seconds.
  //
  // Otherwise we will poll once every 10 minutes - as these events are very
  // infrequent and it's not worth the load on Gateway.  Simply logging back in
  // once a day is the cadence we're ultimately aiming for on these events.
  let interval = LONG_CLIENTSIDE_POLL;
  const products = session.account.products;
  if (products) {
    for (const key of Object.keys(products)) {
      if (
        products[key].created_at * 1000 >
        Date.now() - LONG_CLIENTSIDE_POLL
      ) {
        interval = SHORT_CLIENTSIDE_POLL;
      }
    }
  }

  _mtm.debugger.log(
    'mtm:tags:observer_events',
    `pollClientsideTracking for user ID ${session.id} every ${interval / 1000} seconds`
  );
  const domain = _mtm.helpers.getMozDomain();
  const gatewayUrl = `${domain}/svc/gateway/jsonrpc`;
  const handleClientsideTracking = async function() {
    _mtm.debugger.log(
      'mtm:tags:observer_events',
      'handleClientsideTracking for user ID ' + session.id
    );
    const ts = localStorage.getItem('handleClientsideTracking-ts');
    if (ts && ts > (Date.now() - interval) || !_mtm.helpers.isUserActive()) {
      _mtm.debugger.log(
        'mtm:tags:observer_events',
        `handleClientsideTracking skipped - waiting ${interval / 1000} seconds`
      );
      return setTimeout(handleClientsideTracking, interval);
    }
    localStorage.setItem('handleClientsideTracking-ts', Date.now());

    let messages = [];
    try {
      const result = await _mtm.helpers.runJsonrpcAction(
        gatewayUrl,
        'message.track.list.user.unread',
        {
          user: {
            id: session.id,
          },
        }
      );
      messages = result.messages;
    } catch (error) {
      trackMozError(error);
    }

    _mtm.debugger.log(
      'mtm:tags:observer_events',
      'handleClientsideTracking found messages ' + JSON.stringify(messages)
    );

    for (const message of messages) {
      try {
        const { name, properties, options } = JSON.parse(message.content);
        trackMozEvent(name, properties, options);
        _mtm.debugger.log(
          'mtm:tags:observer_events',
          'handleClientsideTracking marking message as read ' + message.id
        );
        await _mtm.helpers.runJsonrpcAction(
          gatewayUrl,
          'message.read',
          {
            id: message.id,
          }
        );
      } catch (error) {
        trackMozError(error);
      }
    }

    return setTimeout(handleClientsideTracking, 1 + (interval));
  };
  handleClientsideTracking();
};

_mtm.tags.push({
  name: 'Observer Events',
  description:
  // eslint-disable-next-line max-len
  'Fires observer events so that non-front-end events gets enriched with GTM+ad data',
  condition: function (execute) {
    execute();
  },
  execute: function () {
    // Fires once per page. Should watch gateway performance and potential
    // debounce if necessary.
    _mtm.triggers.session(async function (session) {
      if (session) {
        if (session.admin_id) {
          _mtm.debugger.log(
            'mtm:tags:observer_events',
            '_mtm.triggers.session skipping due to sudo session'
          );
          return;
        }
        pollClientsideTracking(session);
      }
    });
  },
});

var sourceIds = {
  production: 'Qp2TmR5oQRJsZ9KZyDDTWjuJfcEpg23l',
  staging: 'P4i8yu85MjixE059Nt2606lg9H9Qooau',
};

_mtm.tags.push({
  name: 'Segment (analytics.js)',
  description: 'Loads Segment then fires pageload and identify calls',
  condition: function(execute) {
    if (!_mtm.helpers.isDevelopment()) {
      execute();
    }
  },

  execute: function() {
    var key = _mtm.helpers.isProduction()
      ? sourceIds['production']
      : sourceIds['staging'];
    var options = {
      'integrations': {
        'Chameleon': false,
        'Intercom': false,
        'Mixpanel': false,
      },
    };

    _mtm.debugger.Segment = {};

    _mtm.triggers.user(function(user) {

      // Subscribers
      if (_mtm.helpers.isSubscriber() &&
          user.account_services.search.level !== 'pro_student') {

        // Non-marketing pages
        if (_mtm.config.team !== 'inbound') {
          options.integrations['Chameleon'] = true;

          if (!_mtm.helpers.isPage('/pro/welcome')) {
            // Disable ad tracking
            options.integrations['AdWords'] = false;
            options.integrations['Bing Ads'] = false;
            options.integrations['Facebook Pixel'] = false;
            options.integrations['LinkedIn Insight Tag'] = false;
            options.integrations['Quora Conversion Pixel'] = false;
            options.integrations['Twitter Ads'] = false;
          }
        }
      }

      // Load Intercom for Subscribers on Moz Pro
      if (_mtm.helpers.hasIntercom()) {
        options.integrations['Intercom'] = true;
        options.integrations['Mixpanel'] = true;
      }

      // Don't double track Hubspot
      if (_mtm.config.service === 'hubspot') {
        options.integrations['HubSpot'] = false;
      }

      _mtm.debugger.Segment.integrationsDisabled = {};

      Object.keys(options.integrations).forEach(function(k) {
        if (options.integrations[k] === false) {
          _mtm.debugger.Segment.integrationsDisabled[k] = false;
        }
      });

      analytics.load(key, options);

      // Handle Identify
      if (user) {
        var userData = {
          'email': user.email,
          'pro_plan': _mtm.helpers.isPro()
            ? user.account.products.search.name
            : null,
          'local_locations': _mtm.helpers.isLocal(),
          'is_owner': _mtm.helpers.isAccountAdmin(),
          'is_lma': _mtm.helpers.isLMA(),
          'is_freetrial': _mtm.helpers.isFreetrialer(),
        };

        var app_source = window.location.search.match(/source=([^&]+)/);
        if (app_source) {
          userData.app_source = app_source[1];
        }

        analytics.identify(user.id, userData);

        // Handle Group -- associate this user with their current account
        // https://segment.com/docs/connections/spec/group/
        //
        // Also handy for associating behaviors with business and revenue
        // See Pendo docs for supported fields
        // https://support.pendo.io/hc/en-us/articles/360046272771-Developer-s-Guide-To-Installing-Pendo#TheInitialization
        var accountData = {
          'id': user.account.id,
          'is_paying': _mtm.helpers.isPro() && !_mtm.helpers.isFreetrialer(),
          'name': user.account.name,
          'planLevel': userData.pro_plan,
        };
        analytics.group(accountData.id, accountData);
      }

      // Handle Pageload
      var pageData = {
        team: _mtm.config.team,
        service: _mtm.config.service,
        env: _mtm.config.env,
      };

      if (user) {
        pageData.accountId = user.account.id;
      }

      //if disable autotrack is on, it is up to the page to handle this
      if (!_mtm.config.disableAutotrack) {
        // @TODO does the initial pageload always fire after user()?
        _mtm.triggers.page(function() {
          var previousHref = window.location.href;
          setTimeout(function() {
            if (previousHref !== window.location.href) {
              //href has changed, must be in a SPA
              pageData.referrer = previousHref;
            }
            var campaignId = _mtm.helpers.get(window,
              ['activeCampaign', 'campaign_id']
            );
            if (campaignId) {
              pageData.pro_campaign_id = campaignId;

              // If campaignId changed, fire an identify also
              if (campaignId !== analytics.user().traits().pro_campaign_id) {
                analytics.identify({ pro_campaign_id: campaignId });
              }
            }
            var pageName = null;
            if (_mtm.config.page && _mtm.config.service) {
              pageName = _mtm.config.service + '-' + _mtm.config.page;
            }

            if (_mtm.config.category) {
              pageData.category = _mtm.config.category; // used in GA integration
              analytics.page(_mtm.config.category, pageName, pageData);
            } else {
              analytics.page(pageName, pageData);
            }
          }, 0);
        });
      } else {
        _mtm.debugger.log('mtm:track:page', 'Auto Page tracking disabled');
      }
    });
  },
});

_mtm.tags.push({
  name: 'Stripe Radar',
  description: 'Loads stripe for Radar - https://stripe.com/docs/radar',
  condition: function(execute) {
    if (_mtm.helpers.isProduction()) {
      execute();
    }
  },
  execute: function() {
    _mtm.triggers.initial(function() {
      _mtm.helpers.loadScript('https://js.stripe.com/v3/');
    });
  },
});

/* globals _wq */
_mtm.tags.push({
  name: 'Wistia',
  description: 'Tracks video plays: https://segment.com/docs/spec/video',
  condition: function(execute) {
    window._wq = window._wq || [];
    _wq.push({ id: '_all', onReady: execute });
  },
  execute: function(video) {
    // Track the first time video playback begins
    video.bind('play', function() {
      trackMozEvent('Video Playback Started', {
        session_id: video._containerId,
        content_asset_id: video.hashedId(),
        position: video.secondsWatched(),
        total_length: video.duration(),
        video_player: 'wistia',
        sound: video.volume(),
        title: video.name(),
      });
      video.unbind;
    });
    
    // Track when the user has watched 25, 50 and 75% of the video
    video.bind('percentwatchedchanged', function (percent, lastPercent) {
      var quartiles = [.25, .50, .75];
      var videoQuartiles = [];

      if (video.state() !== 'playing') {
        return; // don't track seeking/scrubbing
      }

      for (var i = 0; i < quartiles.length; i++) {
        var quartile = quartiles[i];
        if (percent >= quartile && lastPercent < quartile) {
          if (videoQuartiles.indexOf(video.hashedId() + quartile) !== -1) {
            continue; // already tracked this quartile
          }
          videoQuartiles[video.hashedId() + i] = true;
          trackMozEvent('Video Content Playing', {
            session_id: video._containerId,
            asset_id: video.hashedId(),
            title: video.name(),
            position: video.secondsWatched(),
            position_percent: quartile, // not part of Segment's spec
            total_length: video.duration(),
          });
        }
      }
    });

    // Track when the user reaches the end of the video
    video.bind('end', function() {
      trackMozEvent('Video Playback Completed', {
        session_id: video._containerId,
        content_asset_id: video.hashedId(),
        position: video.secondsWatched(),
        total_length: video.duration(),
        video_player: 'wistia',
        sound: video.volume(),
        title: video.name(),
      });
      video.unbind;
    });
  },
});

var userActivityQueue = [];

/**
 * Fires when a user is detected as active after previously being idle.
 *
 * Unlike most trigger queues, this one will not clear, but fire repeatedly.
 * The use-cases of this trigger is different from something like on segment
 * load.
 *
 * @param {Function} callback - the function to be executed
 * @category trigger
 * @returns {void}
 */
var isUserActive = function(callback) {
  if (window._mtm.helpers.isUserActive()) {
    callback();
  }
  userActivityQueue.push(callback);
};

window._mtm.triggers.isUserActive = isUserActive;

/**
 * Fires when a user is detected as active after previously being idle.
 *
 * @param {Function} callback - the function to be executed
 * @category trigger
 * @returns {void}
 */
var triggerUserActiveQueue = function() {
  _mtm.debugger.log('mtm:trigger:executed', 'User active queue');
  userActivityQueue.forEach(function(e) { e(); });
};

window._mtm.triggers.triggerUserActiveQueue = triggerUserActiveQueue;

/**
 * Adds to the queue
 * @param {String} selector the HTML selector for the element
 * @param {Function} callback the function to execute once the element is clicked
 * @returns {void}
 */
var click = function(selector, callback) {
  _mtm.triggers.initial(function() {
    var element = document.querySelector(selector);
    if (!element) {
      //TODO throw error? console? hmm debugger?
      // eslint-disable-next-line no-console
      _mtm.debugger.log(selector, 'element not found');
      return;
    }
    element.addEventListener('click', function() {
      _mtm.debugger.log(
        'mtm:trigger:executed',
        'Element was clicked ' + selector
      );
      callback(arguments);
    });
  });
};

window._mtm.triggers.click = click;

var initialQueue = [];
/**
 * Trigger a callback when the page initially loads
 * This will remove all elements in the queue after page loads
 * @param {Function} callback - the function to be executed
 * @returns {void}
 */
var initial = function(callback) {

  //execute if the page has already loaded
  //we do this since the first time is added, a page load
  //has already happened, and we want to include that
  if (document.readyState !== 'loading') {
    callback();
  } else {
    initialQueue.push(callback);
  }
};

//First page load
document.addEventListener('DOMContentLoaded', function() {
  initialQueue.forEach(function(e) { e() });
  _mtm.debugger.log('mtm:trigger:executed', 'Initial page loaded');
  initialQueue = []; //clear queue
});

window._mtm.triggers.initial = initial;


var pageQueue = [];
/**
 * Trigger a callback when the page changes
 * This will keep all of the necessary callbacks in a queue
 * when triggerPage is called, it will fire all callbacks in the queue
 * @param {Function} callback - the function to be executed
 * @returns {void}
 */
var page = function(callback) {
  pageQueue.push(callback);

  //execute if the page has already loaded
  //we do this since the first time is added, a page load
  //has already happened, and we want to include that
  if (document.readyState !== 'loading') {
    callback();
  }
};

window._mtm.triggers.page = page;

/**
 * Fires all callbacks in the queue
 * @param {Event} event the page change event
 * @returns {void}
 */
var triggerPage = function(event) {
  var newPath = _mtm.helpers.get(event, ['detail', 'urlPath']);
  var message = 'Page view detected';
  if (newPath) {
    message += ' - ' +
      window.location.protocol +
      window.location.host +
      newPath;
  }
  _mtm.debugger.log('mtm:trigger:executed', message);
  pageQueue.forEach(function(e) { e() });
};

window._mtm.triggers.triggerPage = triggerPage;

/**
 * Clears page queue
 * @returns {void}
 */
var clearPageQueue = function() {
  pageQueue = [];
};

window._mtm.triggers.clearPageQueue = clearPageQueue;

//First page load
document.addEventListener('DOMContentLoaded', window._mtm.triggers.triggerPage);

//URL changes (SPA)
document.addEventListener('pushstate', window._mtm.triggers.triggerPage);


var segmentLoadedQueue = [];
var hasSegmentLoaded = false;

/**
 * Fires when Segment's analytics.js library has been loaded (but before 3rd parties have loaded)
 * @param {Function} callback - the function to be executed
 * @category trigger
 * @returns {void}
 */
var segmentLoaded = function(callback) {
  if (hasSegmentLoaded) {
    callback();
  } else {
    segmentLoadedQueue.push(callback);
  }
};

window._mtm.triggers.segmentLoaded = segmentLoaded;

/**
 * Fires when Segment's analytics.js library has been loaded (but before 3rd parties have loaded)
 * @param {Function} callback - the function to be executed
 * @category trigger
 * @returns {void}
 */
var triggerSegmentLoaded = function() {
  _mtm.debugger.log('mtm:trigger:executed', 'analytics.js was loaded');
  hasSegmentLoaded = true;
  segmentLoadedQueue.forEach(function(e) { e() });
  segmentLoadedQueue = []; // clear queue
};

window._mtm.triggers.triggerSegmentLoaded = triggerSegmentLoaded;

/**
 * Trigger a callback when the session is ready.
 *
 * This method is still present to be api compliant with possible existing uses.
 * The exact same functionality can be achieved directly using getSession()
 * helper. Triggers.user is the old namespace for this method, while
 * trigger.session can be considered usable.
 *
 * @param {function} callback - callback(user) with the user data as the param
 * @returns {void}
 */
var session = function(callback) {
  _mtm.helpers.getSession()
    .then((session) => {
      callback(session);
    });
};

// Preserve triggers.user namespace to be backward compatible.
window._mtm.triggers.session = window._mtm.triggers.user = session;

var supportedEventQueue = [];

/**
 * Fires when Segment's analytics.js library has been loaded (but before 3rd parties have loaded)
 * @param {Function} callback - the function to be executed
 * @returns {void}
 */
var supportedEvent = function(callback) {
  supportedEventQueue.push(callback);
};
window._mtm.triggers.supportedEvent = supportedEvent;


/**
 * Forces an supported event trigger
 * @param {String} event the event name
 * @param {Object} props any props to pass along to segment
 * @param {Object} options any options to pass along to segment
 * @returns {void}
 */
var triggerSupportedEvent = function(event, props, options) {
  _mtm.debugger.log('mtm:trigger:executed', 'Supported Event fired: ' + event);
  supportedEventQueue.forEach(function(e) { e(event, props, options)});
  // Don't clear queue. we want this to run on every event
};

window._mtm.triggers.triggerSupportedEvent = triggerSupportedEvent;

var visibileQueue = [];

var visibilityObserver = new MutationObserver(function() {
  visibileQueue.foreach(function(listener) {
    var element = document.querySelector(listener.selector);
    if (!element) {
      return;
    }
    listener.callback(element);
    _mtm.debugger.log(
      'mtm:trigger:executed',
      'Element is visible ' + listener.selector
    );
    visibileQueue.splice(i, 1);
    if (visibileQueue.length === 0) {
      //only listen if there is a queue
      visibilityObserver.disconnect();
    }
  });
});
/**
 * Trigger a callback when an element becomes visible on the DOM
 * @param {String} selector the element to wait for
 * @param {Function} callback - the function to be executed
 * @returns {void}
 */
var visible = function(selector, callback) {
  //if already available, immediately trigger callback
  var element = document.querySelector(selector);
  if (element) {
    _mtm.debugger.log('mtm:trigger:executed', 'Element is visible ' + selector);
    callback(element);
  }
  //start observer is queue is empty
  if (visibileQueue.length === 0) {
    visibilityObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }
  visibileQueue.push({ callback: callback, selector: selector });
};

window._mtm.triggers.visible = visible;

_mtm.tags.forEach(function(tag) {
  var executeTag = function() {
    _mtm.debugger.log('mtm:debugger:tag:execute', tag.name);
    _mtm.debugger.tagsExecuted.push(tag);
    tag.execute.apply(this, arguments);
  };
  tag.condition(executeTag);
});


},{"lodash/throttle":20,"xss":23}],2:[function(require,module,exports){
/**
 * cssfilter
 *
 * @author 老雷<leizongmin@gmail.com>
 */

var DEFAULT = require('./default');
var parseStyle = require('./parser');
var _ = require('./util');


/**
 * 返回值是否为空
 *
 * @param {Object} obj
 * @return {Boolean}
 */
function isNull (obj) {
  return (obj === undefined || obj === null);
}

/**
 * 浅拷贝对象
 *
 * @param {Object} obj
 * @return {Object}
 */
function shallowCopyObject (obj) {
  var ret = {};
  for (var i in obj) {
    ret[i] = obj[i];
  }
  return ret;
}

/**
 * 创建CSS过滤器
 *
 * @param {Object} options
 *   - {Object} whiteList
 *   - {Function} onAttr
 *   - {Function} onIgnoreAttr
 *   - {Function} safeAttrValue
 */
function FilterCSS (options) {
  options = shallowCopyObject(options || {});
  options.whiteList = options.whiteList || DEFAULT.whiteList;
  options.onAttr = options.onAttr || DEFAULT.onAttr;
  options.onIgnoreAttr = options.onIgnoreAttr || DEFAULT.onIgnoreAttr;
  options.safeAttrValue = options.safeAttrValue || DEFAULT.safeAttrValue;
  this.options = options;
}

FilterCSS.prototype.process = function (css) {
  // 兼容各种奇葩输入
  css = css || '';
  css = css.toString();
  if (!css) return '';

  var me = this;
  var options = me.options;
  var whiteList = options.whiteList;
  var onAttr = options.onAttr;
  var onIgnoreAttr = options.onIgnoreAttr;
  var safeAttrValue = options.safeAttrValue;

  var retCSS = parseStyle(css, function (sourcePosition, position, name, value, source) {

    var check = whiteList[name];
    var isWhite = false;
    if (check === true) isWhite = check;
    else if (typeof check === 'function') isWhite = check(value);
    else if (check instanceof RegExp) isWhite = check.test(value);
    if (isWhite !== true) isWhite = false;

    // 如果过滤后 value 为空则直接忽略
    value = safeAttrValue(name, value);
    if (!value) return;

    var opts = {
      position: position,
      sourcePosition: sourcePosition,
      source: source,
      isWhite: isWhite
    };

    if (isWhite) {

      var ret = onAttr(name, value, opts);
      if (isNull(ret)) {
        return name + ':' + value;
      } else {
        return ret;
      }

    } else {

      var ret = onIgnoreAttr(name, value, opts);
      if (!isNull(ret)) {
        return ret;
      }

    }
  });

  return retCSS;
};


module.exports = FilterCSS;

},{"./default":3,"./parser":5,"./util":6}],3:[function(require,module,exports){
/**
 * cssfilter
 *
 * @author 老雷<leizongmin@gmail.com>
 */

function getDefaultWhiteList () {
  // 白名单值说明：
  // true: 允许该属性
  // Function: function (val) { } 返回true表示允许该属性，其他值均表示不允许
  // RegExp: regexp.test(val) 返回true表示允许该属性，其他值均表示不允许
  // 除上面列出的值外均表示不允许
  var whiteList = {};

  whiteList['align-content'] = false; // default: auto
  whiteList['align-items'] = false; // default: auto
  whiteList['align-self'] = false; // default: auto
  whiteList['alignment-adjust'] = false; // default: auto
  whiteList['alignment-baseline'] = false; // default: baseline
  whiteList['all'] = false; // default: depending on individual properties
  whiteList['anchor-point'] = false; // default: none
  whiteList['animation'] = false; // default: depending on individual properties
  whiteList['animation-delay'] = false; // default: 0
  whiteList['animation-direction'] = false; // default: normal
  whiteList['animation-duration'] = false; // default: 0
  whiteList['animation-fill-mode'] = false; // default: none
  whiteList['animation-iteration-count'] = false; // default: 1
  whiteList['animation-name'] = false; // default: none
  whiteList['animation-play-state'] = false; // default: running
  whiteList['animation-timing-function'] = false; // default: ease
  whiteList['azimuth'] = false; // default: center
  whiteList['backface-visibility'] = false; // default: visible
  whiteList['background'] = true; // default: depending on individual properties
  whiteList['background-attachment'] = true; // default: scroll
  whiteList['background-clip'] = true; // default: border-box
  whiteList['background-color'] = true; // default: transparent
  whiteList['background-image'] = true; // default: none
  whiteList['background-origin'] = true; // default: padding-box
  whiteList['background-position'] = true; // default: 0% 0%
  whiteList['background-repeat'] = true; // default: repeat
  whiteList['background-size'] = true; // default: auto
  whiteList['baseline-shift'] = false; // default: baseline
  whiteList['binding'] = false; // default: none
  whiteList['bleed'] = false; // default: 6pt
  whiteList['bookmark-label'] = false; // default: content()
  whiteList['bookmark-level'] = false; // default: none
  whiteList['bookmark-state'] = false; // default: open
  whiteList['border'] = true; // default: depending on individual properties
  whiteList['border-bottom'] = true; // default: depending on individual properties
  whiteList['border-bottom-color'] = true; // default: current color
  whiteList['border-bottom-left-radius'] = true; // default: 0
  whiteList['border-bottom-right-radius'] = true; // default: 0
  whiteList['border-bottom-style'] = true; // default: none
  whiteList['border-bottom-width'] = true; // default: medium
  whiteList['border-collapse'] = true; // default: separate
  whiteList['border-color'] = true; // default: depending on individual properties
  whiteList['border-image'] = true; // default: none
  whiteList['border-image-outset'] = true; // default: 0
  whiteList['border-image-repeat'] = true; // default: stretch
  whiteList['border-image-slice'] = true; // default: 100%
  whiteList['border-image-source'] = true; // default: none
  whiteList['border-image-width'] = true; // default: 1
  whiteList['border-left'] = true; // default: depending on individual properties
  whiteList['border-left-color'] = true; // default: current color
  whiteList['border-left-style'] = true; // default: none
  whiteList['border-left-width'] = true; // default: medium
  whiteList['border-radius'] = true; // default: 0
  whiteList['border-right'] = true; // default: depending on individual properties
  whiteList['border-right-color'] = true; // default: current color
  whiteList['border-right-style'] = true; // default: none
  whiteList['border-right-width'] = true; // default: medium
  whiteList['border-spacing'] = true; // default: 0
  whiteList['border-style'] = true; // default: depending on individual properties
  whiteList['border-top'] = true; // default: depending on individual properties
  whiteList['border-top-color'] = true; // default: current color
  whiteList['border-top-left-radius'] = true; // default: 0
  whiteList['border-top-right-radius'] = true; // default: 0
  whiteList['border-top-style'] = true; // default: none
  whiteList['border-top-width'] = true; // default: medium
  whiteList['border-width'] = true; // default: depending on individual properties
  whiteList['bottom'] = false; // default: auto
  whiteList['box-decoration-break'] = true; // default: slice
  whiteList['box-shadow'] = true; // default: none
  whiteList['box-sizing'] = true; // default: content-box
  whiteList['box-snap'] = true; // default: none
  whiteList['box-suppress'] = true; // default: show
  whiteList['break-after'] = true; // default: auto
  whiteList['break-before'] = true; // default: auto
  whiteList['break-inside'] = true; // default: auto
  whiteList['caption-side'] = false; // default: top
  whiteList['chains'] = false; // default: none
  whiteList['clear'] = true; // default: none
  whiteList['clip'] = false; // default: auto
  whiteList['clip-path'] = false; // default: none
  whiteList['clip-rule'] = false; // default: nonzero
  whiteList['color'] = true; // default: implementation dependent
  whiteList['color-interpolation-filters'] = true; // default: auto
  whiteList['column-count'] = false; // default: auto
  whiteList['column-fill'] = false; // default: balance
  whiteList['column-gap'] = false; // default: normal
  whiteList['column-rule'] = false; // default: depending on individual properties
  whiteList['column-rule-color'] = false; // default: current color
  whiteList['column-rule-style'] = false; // default: medium
  whiteList['column-rule-width'] = false; // default: medium
  whiteList['column-span'] = false; // default: none
  whiteList['column-width'] = false; // default: auto
  whiteList['columns'] = false; // default: depending on individual properties
  whiteList['contain'] = false; // default: none
  whiteList['content'] = false; // default: normal
  whiteList['counter-increment'] = false; // default: none
  whiteList['counter-reset'] = false; // default: none
  whiteList['counter-set'] = false; // default: none
  whiteList['crop'] = false; // default: auto
  whiteList['cue'] = false; // default: depending on individual properties
  whiteList['cue-after'] = false; // default: none
  whiteList['cue-before'] = false; // default: none
  whiteList['cursor'] = false; // default: auto
  whiteList['direction'] = false; // default: ltr
  whiteList['display'] = true; // default: depending on individual properties
  whiteList['display-inside'] = true; // default: auto
  whiteList['display-list'] = true; // default: none
  whiteList['display-outside'] = true; // default: inline-level
  whiteList['dominant-baseline'] = false; // default: auto
  whiteList['elevation'] = false; // default: level
  whiteList['empty-cells'] = false; // default: show
  whiteList['filter'] = false; // default: none
  whiteList['flex'] = false; // default: depending on individual properties
  whiteList['flex-basis'] = false; // default: auto
  whiteList['flex-direction'] = false; // default: row
  whiteList['flex-flow'] = false; // default: depending on individual properties
  whiteList['flex-grow'] = false; // default: 0
  whiteList['flex-shrink'] = false; // default: 1
  whiteList['flex-wrap'] = false; // default: nowrap
  whiteList['float'] = false; // default: none
  whiteList['float-offset'] = false; // default: 0 0
  whiteList['flood-color'] = false; // default: black
  whiteList['flood-opacity'] = false; // default: 1
  whiteList['flow-from'] = false; // default: none
  whiteList['flow-into'] = false; // default: none
  whiteList['font'] = true; // default: depending on individual properties
  whiteList['font-family'] = true; // default: implementation dependent
  whiteList['font-feature-settings'] = true; // default: normal
  whiteList['font-kerning'] = true; // default: auto
  whiteList['font-language-override'] = true; // default: normal
  whiteList['font-size'] = true; // default: medium
  whiteList['font-size-adjust'] = true; // default: none
  whiteList['font-stretch'] = true; // default: normal
  whiteList['font-style'] = true; // default: normal
  whiteList['font-synthesis'] = true; // default: weight style
  whiteList['font-variant'] = true; // default: normal
  whiteList['font-variant-alternates'] = true; // default: normal
  whiteList['font-variant-caps'] = true; // default: normal
  whiteList['font-variant-east-asian'] = true; // default: normal
  whiteList['font-variant-ligatures'] = true; // default: normal
  whiteList['font-variant-numeric'] = true; // default: normal
  whiteList['font-variant-position'] = true; // default: normal
  whiteList['font-weight'] = true; // default: normal
  whiteList['grid'] = false; // default: depending on individual properties
  whiteList['grid-area'] = false; // default: depending on individual properties
  whiteList['grid-auto-columns'] = false; // default: auto
  whiteList['grid-auto-flow'] = false; // default: none
  whiteList['grid-auto-rows'] = false; // default: auto
  whiteList['grid-column'] = false; // default: depending on individual properties
  whiteList['grid-column-end'] = false; // default: auto
  whiteList['grid-column-start'] = false; // default: auto
  whiteList['grid-row'] = false; // default: depending on individual properties
  whiteList['grid-row-end'] = false; // default: auto
  whiteList['grid-row-start'] = false; // default: auto
  whiteList['grid-template'] = false; // default: depending on individual properties
  whiteList['grid-template-areas'] = false; // default: none
  whiteList['grid-template-columns'] = false; // default: none
  whiteList['grid-template-rows'] = false; // default: none
  whiteList['hanging-punctuation'] = false; // default: none
  whiteList['height'] = true; // default: auto
  whiteList['hyphens'] = false; // default: manual
  whiteList['icon'] = false; // default: auto
  whiteList['image-orientation'] = false; // default: auto
  whiteList['image-resolution'] = false; // default: normal
  whiteList['ime-mode'] = false; // default: auto
  whiteList['initial-letters'] = false; // default: normal
  whiteList['inline-box-align'] = false; // default: last
  whiteList['justify-content'] = false; // default: auto
  whiteList['justify-items'] = false; // default: auto
  whiteList['justify-self'] = false; // default: auto
  whiteList['left'] = false; // default: auto
  whiteList['letter-spacing'] = true; // default: normal
  whiteList['lighting-color'] = true; // default: white
  whiteList['line-box-contain'] = false; // default: block inline replaced
  whiteList['line-break'] = false; // default: auto
  whiteList['line-grid'] = false; // default: match-parent
  whiteList['line-height'] = false; // default: normal
  whiteList['line-snap'] = false; // default: none
  whiteList['line-stacking'] = false; // default: depending on individual properties
  whiteList['line-stacking-ruby'] = false; // default: exclude-ruby
  whiteList['line-stacking-shift'] = false; // default: consider-shifts
  whiteList['line-stacking-strategy'] = false; // default: inline-line-height
  whiteList['list-style'] = true; // default: depending on individual properties
  whiteList['list-style-image'] = true; // default: none
  whiteList['list-style-position'] = true; // default: outside
  whiteList['list-style-type'] = true; // default: disc
  whiteList['margin'] = true; // default: depending on individual properties
  whiteList['margin-bottom'] = true; // default: 0
  whiteList['margin-left'] = true; // default: 0
  whiteList['margin-right'] = true; // default: 0
  whiteList['margin-top'] = true; // default: 0
  whiteList['marker-offset'] = false; // default: auto
  whiteList['marker-side'] = false; // default: list-item
  whiteList['marks'] = false; // default: none
  whiteList['mask'] = false; // default: border-box
  whiteList['mask-box'] = false; // default: see individual properties
  whiteList['mask-box-outset'] = false; // default: 0
  whiteList['mask-box-repeat'] = false; // default: stretch
  whiteList['mask-box-slice'] = false; // default: 0 fill
  whiteList['mask-box-source'] = false; // default: none
  whiteList['mask-box-width'] = false; // default: auto
  whiteList['mask-clip'] = false; // default: border-box
  whiteList['mask-image'] = false; // default: none
  whiteList['mask-origin'] = false; // default: border-box
  whiteList['mask-position'] = false; // default: center
  whiteList['mask-repeat'] = false; // default: no-repeat
  whiteList['mask-size'] = false; // default: border-box
  whiteList['mask-source-type'] = false; // default: auto
  whiteList['mask-type'] = false; // default: luminance
  whiteList['max-height'] = true; // default: none
  whiteList['max-lines'] = false; // default: none
  whiteList['max-width'] = true; // default: none
  whiteList['min-height'] = true; // default: 0
  whiteList['min-width'] = true; // default: 0
  whiteList['move-to'] = false; // default: normal
  whiteList['nav-down'] = false; // default: auto
  whiteList['nav-index'] = false; // default: auto
  whiteList['nav-left'] = false; // default: auto
  whiteList['nav-right'] = false; // default: auto
  whiteList['nav-up'] = false; // default: auto
  whiteList['object-fit'] = false; // default: fill
  whiteList['object-position'] = false; // default: 50% 50%
  whiteList['opacity'] = false; // default: 1
  whiteList['order'] = false; // default: 0
  whiteList['orphans'] = false; // default: 2
  whiteList['outline'] = false; // default: depending on individual properties
  whiteList['outline-color'] = false; // default: invert
  whiteList['outline-offset'] = false; // default: 0
  whiteList['outline-style'] = false; // default: none
  whiteList['outline-width'] = false; // default: medium
  whiteList['overflow'] = false; // default: depending on individual properties
  whiteList['overflow-wrap'] = false; // default: normal
  whiteList['overflow-x'] = false; // default: visible
  whiteList['overflow-y'] = false; // default: visible
  whiteList['padding'] = true; // default: depending on individual properties
  whiteList['padding-bottom'] = true; // default: 0
  whiteList['padding-left'] = true; // default: 0
  whiteList['padding-right'] = true; // default: 0
  whiteList['padding-top'] = true; // default: 0
  whiteList['page'] = false; // default: auto
  whiteList['page-break-after'] = false; // default: auto
  whiteList['page-break-before'] = false; // default: auto
  whiteList['page-break-inside'] = false; // default: auto
  whiteList['page-policy'] = false; // default: start
  whiteList['pause'] = false; // default: implementation dependent
  whiteList['pause-after'] = false; // default: implementation dependent
  whiteList['pause-before'] = false; // default: implementation dependent
  whiteList['perspective'] = false; // default: none
  whiteList['perspective-origin'] = false; // default: 50% 50%
  whiteList['pitch'] = false; // default: medium
  whiteList['pitch-range'] = false; // default: 50
  whiteList['play-during'] = false; // default: auto
  whiteList['position'] = false; // default: static
  whiteList['presentation-level'] = false; // default: 0
  whiteList['quotes'] = false; // default: text
  whiteList['region-fragment'] = false; // default: auto
  whiteList['resize'] = false; // default: none
  whiteList['rest'] = false; // default: depending on individual properties
  whiteList['rest-after'] = false; // default: none
  whiteList['rest-before'] = false; // default: none
  whiteList['richness'] = false; // default: 50
  whiteList['right'] = false; // default: auto
  whiteList['rotation'] = false; // default: 0
  whiteList['rotation-point'] = false; // default: 50% 50%
  whiteList['ruby-align'] = false; // default: auto
  whiteList['ruby-merge'] = false; // default: separate
  whiteList['ruby-position'] = false; // default: before
  whiteList['shape-image-threshold'] = false; // default: 0.0
  whiteList['shape-outside'] = false; // default: none
  whiteList['shape-margin'] = false; // default: 0
  whiteList['size'] = false; // default: auto
  whiteList['speak'] = false; // default: auto
  whiteList['speak-as'] = false; // default: normal
  whiteList['speak-header'] = false; // default: once
  whiteList['speak-numeral'] = false; // default: continuous
  whiteList['speak-punctuation'] = false; // default: none
  whiteList['speech-rate'] = false; // default: medium
  whiteList['stress'] = false; // default: 50
  whiteList['string-set'] = false; // default: none
  whiteList['tab-size'] = false; // default: 8
  whiteList['table-layout'] = false; // default: auto
  whiteList['text-align'] = true; // default: start
  whiteList['text-align-last'] = true; // default: auto
  whiteList['text-combine-upright'] = true; // default: none
  whiteList['text-decoration'] = true; // default: none
  whiteList['text-decoration-color'] = true; // default: currentColor
  whiteList['text-decoration-line'] = true; // default: none
  whiteList['text-decoration-skip'] = true; // default: objects
  whiteList['text-decoration-style'] = true; // default: solid
  whiteList['text-emphasis'] = true; // default: depending on individual properties
  whiteList['text-emphasis-color'] = true; // default: currentColor
  whiteList['text-emphasis-position'] = true; // default: over right
  whiteList['text-emphasis-style'] = true; // default: none
  whiteList['text-height'] = true; // default: auto
  whiteList['text-indent'] = true; // default: 0
  whiteList['text-justify'] = true; // default: auto
  whiteList['text-orientation'] = true; // default: mixed
  whiteList['text-overflow'] = true; // default: clip
  whiteList['text-shadow'] = true; // default: none
  whiteList['text-space-collapse'] = true; // default: collapse
  whiteList['text-transform'] = true; // default: none
  whiteList['text-underline-position'] = true; // default: auto
  whiteList['text-wrap'] = true; // default: normal
  whiteList['top'] = false; // default: auto
  whiteList['transform'] = false; // default: none
  whiteList['transform-origin'] = false; // default: 50% 50% 0
  whiteList['transform-style'] = false; // default: flat
  whiteList['transition'] = false; // default: depending on individual properties
  whiteList['transition-delay'] = false; // default: 0s
  whiteList['transition-duration'] = false; // default: 0s
  whiteList['transition-property'] = false; // default: all
  whiteList['transition-timing-function'] = false; // default: ease
  whiteList['unicode-bidi'] = false; // default: normal
  whiteList['vertical-align'] = false; // default: baseline
  whiteList['visibility'] = false; // default: visible
  whiteList['voice-balance'] = false; // default: center
  whiteList['voice-duration'] = false; // default: auto
  whiteList['voice-family'] = false; // default: implementation dependent
  whiteList['voice-pitch'] = false; // default: medium
  whiteList['voice-range'] = false; // default: medium
  whiteList['voice-rate'] = false; // default: normal
  whiteList['voice-stress'] = false; // default: normal
  whiteList['voice-volume'] = false; // default: medium
  whiteList['volume'] = false; // default: medium
  whiteList['white-space'] = false; // default: normal
  whiteList['widows'] = false; // default: 2
  whiteList['width'] = true; // default: auto
  whiteList['will-change'] = false; // default: auto
  whiteList['word-break'] = true; // default: normal
  whiteList['word-spacing'] = true; // default: normal
  whiteList['word-wrap'] = true; // default: normal
  whiteList['wrap-flow'] = false; // default: auto
  whiteList['wrap-through'] = false; // default: wrap
  whiteList['writing-mode'] = false; // default: horizontal-tb
  whiteList['z-index'] = false; // default: auto

  return whiteList;
}


/**
 * 匹配到白名单上的一个属性时
 *
 * @param {String} name
 * @param {String} value
 * @param {Object} options
 * @return {String}
 */
function onAttr (name, value, options) {
  // do nothing
}

/**
 * 匹配到不在白名单上的一个属性时
 *
 * @param {String} name
 * @param {String} value
 * @param {Object} options
 * @return {String}
 */
function onIgnoreAttr (name, value, options) {
  // do nothing
}

var REGEXP_URL_JAVASCRIPT = /javascript\s*\:/img;

/**
 * 过滤属性值
 *
 * @param {String} name
 * @param {String} value
 * @return {String}
 */
function safeAttrValue(name, value) {
  if (REGEXP_URL_JAVASCRIPT.test(value)) return '';
  return value;
}


exports.whiteList = getDefaultWhiteList();
exports.getDefaultWhiteList = getDefaultWhiteList;
exports.onAttr = onAttr;
exports.onIgnoreAttr = onIgnoreAttr;
exports.safeAttrValue = safeAttrValue;

},{}],4:[function(require,module,exports){
/**
 * cssfilter
 *
 * @author 老雷<leizongmin@gmail.com>
 */

var DEFAULT = require('./default');
var FilterCSS = require('./css');


/**
 * XSS过滤
 *
 * @param {String} css 要过滤的CSS代码
 * @param {Object} options 选项：whiteList, onAttr, onIgnoreAttr
 * @return {String}
 */
function filterCSS (html, options) {
  var xss = new FilterCSS(options);
  return xss.process(html);
}


// 输出
exports = module.exports = filterCSS;
exports.FilterCSS = FilterCSS;
for (var i in DEFAULT) exports[i] = DEFAULT[i];

// 在浏览器端使用
if (typeof window !== 'undefined') {
  window.filterCSS = module.exports;
}

},{"./css":2,"./default":3}],5:[function(require,module,exports){
/**
 * cssfilter
 *
 * @author 老雷<leizongmin@gmail.com>
 */

var _ = require('./util');


/**
 * 解析style
 *
 * @param {String} css
 * @param {Function} onAttr 处理属性的函数
 *   参数格式： function (sourcePosition, position, name, value, source)
 * @return {String}
 */
function parseStyle (css, onAttr) {
  css = _.trimRight(css);
  if (css[css.length - 1] !== ';') css += ';';
  var cssLength = css.length;
  var isParenthesisOpen = false;
  var lastPos = 0;
  var i = 0;
  var retCSS = '';

  function addNewAttr () {
    // 如果没有正常的闭合圆括号，则直接忽略当前属性
    if (!isParenthesisOpen) {
      var source = _.trim(css.slice(lastPos, i));
      var j = source.indexOf(':');
      if (j !== -1) {
        var name = _.trim(source.slice(0, j));
        var value = _.trim(source.slice(j + 1));
        // 必须有属性名称
        if (name) {
          var ret = onAttr(lastPos, retCSS.length, name, value, source);
          if (ret) retCSS += ret + '; ';
        }
      }
    }
    lastPos = i + 1;
  }

  for (; i < cssLength; i++) {
    var c = css[i];
    if (c === '/' && css[i + 1] === '*') {
      // 备注开始
      var j = css.indexOf('*/', i + 2);
      // 如果没有正常的备注结束，则后面的部分全部跳过
      if (j === -1) break;
      // 直接将当前位置调到备注结尾，并且初始化状态
      i = j + 1;
      lastPos = i + 1;
      isParenthesisOpen = false;
    } else if (c === '(') {
      isParenthesisOpen = true;
    } else if (c === ')') {
      isParenthesisOpen = false;
    } else if (c === ';') {
      if (isParenthesisOpen) {
        // 在圆括号里面，忽略
      } else {
        addNewAttr();
      }
    } else if (c === '\n') {
      addNewAttr();
    }
  }

  return _.trim(retCSS);
}

module.exports = parseStyle;

},{"./util":6}],6:[function(require,module,exports){
module.exports = {
  indexOf: function (arr, item) {
    var i, j;
    if (Array.prototype.indexOf) {
      return arr.indexOf(item);
    }
    for (i = 0, j = arr.length; i < j; i++) {
      if (arr[i] === item) {
        return i;
      }
    }
    return -1;
  },
  forEach: function (arr, fn, scope) {
    var i, j;
    if (Array.prototype.forEach) {
      return arr.forEach(fn, scope);
    }
    for (i = 0, j = arr.length; i < j; i++) {
      fn.call(scope, arr[i], i, arr);
    }
  },
  trim: function (str) {
    if (String.prototype.trim) {
      return str.trim();
    }
    return str.replace(/(^\s*)|(\s*$)/g, '');
  },
  trimRight: function (str) {
    if (String.prototype.trimRight) {
      return str.trimRight();
    }
    return str.replace(/(\s*$)/g, '');
  }
};

},{}],7:[function(require,module,exports){
var root = require('./_root');

/** Built-in value references. */
var Symbol = root.Symbol;

module.exports = Symbol;

},{"./_root":13}],8:[function(require,module,exports){
var Symbol = require('./_Symbol'),
    getRawTag = require('./_getRawTag'),
    objectToString = require('./_objectToString');

/** `Object#toString` result references. */
var nullTag = '[object Null]',
    undefinedTag = '[object Undefined]';

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * The base implementation of `getTag` without fallbacks for buggy environments.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the `toStringTag`.
 */
function baseGetTag(value) {
  if (value == null) {
    return value === undefined ? undefinedTag : nullTag;
  }
  return (symToStringTag && symToStringTag in Object(value))
    ? getRawTag(value)
    : objectToString(value);
}

module.exports = baseGetTag;

},{"./_Symbol":7,"./_getRawTag":11,"./_objectToString":12}],9:[function(require,module,exports){
var trimmedEndIndex = require('./_trimmedEndIndex');

/** Used to match leading whitespace. */
var reTrimStart = /^\s+/;

/**
 * The base implementation of `_.trim`.
 *
 * @private
 * @param {string} string The string to trim.
 * @returns {string} Returns the trimmed string.
 */
function baseTrim(string) {
  return string
    ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, '')
    : string;
}

module.exports = baseTrim;

},{"./_trimmedEndIndex":14}],10:[function(require,module,exports){
(function (global){(function (){
/** Detect free variable `global` from Node.js. */
var freeGlobal = typeof global == 'object' && global && global.Object === Object && global;

module.exports = freeGlobal;

}).call(this)}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})

},{}],11:[function(require,module,exports){
var Symbol = require('./_Symbol');

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the raw `toStringTag`.
 */
function getRawTag(value) {
  var isOwn = hasOwnProperty.call(value, symToStringTag),
      tag = value[symToStringTag];

  try {
    value[symToStringTag] = undefined;
    var unmasked = true;
  } catch (e) {}

  var result = nativeObjectToString.call(value);
  if (unmasked) {
    if (isOwn) {
      value[symToStringTag] = tag;
    } else {
      delete value[symToStringTag];
    }
  }
  return result;
}

module.exports = getRawTag;

},{"./_Symbol":7}],12:[function(require,module,exports){
/** Used for built-in method references. */
var objectProto = Object.prototype;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/**
 * Converts `value` to a string using `Object.prototype.toString`.
 *
 * @private
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 */
function objectToString(value) {
  return nativeObjectToString.call(value);
}

module.exports = objectToString;

},{}],13:[function(require,module,exports){
var freeGlobal = require('./_freeGlobal');

/** Detect free variable `self`. */
var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

/** Used as a reference to the global object. */
var root = freeGlobal || freeSelf || Function('return this')();

module.exports = root;

},{"./_freeGlobal":10}],14:[function(require,module,exports){
/** Used to match a single whitespace character. */
var reWhitespace = /\s/;

/**
 * Used by `_.trim` and `_.trimEnd` to get the index of the last non-whitespace
 * character of `string`.
 *
 * @private
 * @param {string} string The string to inspect.
 * @returns {number} Returns the index of the last non-whitespace character.
 */
function trimmedEndIndex(string) {
  var index = string.length;

  while (index-- && reWhitespace.test(string.charAt(index))) {}
  return index;
}

module.exports = trimmedEndIndex;

},{}],15:[function(require,module,exports){
var isObject = require('./isObject'),
    now = require('./now'),
    toNumber = require('./toNumber');

/** Error message constants. */
var FUNC_ERROR_TEXT = 'Expected a function';

/* Built-in method references for those with the same name as other `lodash` methods. */
var nativeMax = Math.max,
    nativeMin = Math.min;

/**
 * Creates a debounced function that delays invoking `func` until after `wait`
 * milliseconds have elapsed since the last time the debounced function was
 * invoked. The debounced function comes with a `cancel` method to cancel
 * delayed `func` invocations and a `flush` method to immediately invoke them.
 * Provide `options` to indicate whether `func` should be invoked on the
 * leading and/or trailing edge of the `wait` timeout. The `func` is invoked
 * with the last arguments provided to the debounced function. Subsequent
 * calls to the debounced function return the result of the last `func`
 * invocation.
 *
 * **Note:** If `leading` and `trailing` options are `true`, `func` is
 * invoked on the trailing edge of the timeout only if the debounced function
 * is invoked more than once during the `wait` timeout.
 *
 * If `wait` is `0` and `leading` is `false`, `func` invocation is deferred
 * until to the next tick, similar to `setTimeout` with a timeout of `0`.
 *
 * See [David Corbacho's article](https://css-tricks.com/debouncing-throttling-explained-examples/)
 * for details over the differences between `_.debounce` and `_.throttle`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Function
 * @param {Function} func The function to debounce.
 * @param {number} [wait=0] The number of milliseconds to delay.
 * @param {Object} [options={}] The options object.
 * @param {boolean} [options.leading=false]
 *  Specify invoking on the leading edge of the timeout.
 * @param {number} [options.maxWait]
 *  The maximum time `func` is allowed to be delayed before it's invoked.
 * @param {boolean} [options.trailing=true]
 *  Specify invoking on the trailing edge of the timeout.
 * @returns {Function} Returns the new debounced function.
 * @example
 *
 * // Avoid costly calculations while the window size is in flux.
 * jQuery(window).on('resize', _.debounce(calculateLayout, 150));
 *
 * // Invoke `sendMail` when clicked, debouncing subsequent calls.
 * jQuery(element).on('click', _.debounce(sendMail, 300, {
 *   'leading': true,
 *   'trailing': false
 * }));
 *
 * // Ensure `batchLog` is invoked once after 1 second of debounced calls.
 * var debounced = _.debounce(batchLog, 250, { 'maxWait': 1000 });
 * var source = new EventSource('/stream');
 * jQuery(source).on('message', debounced);
 *
 * // Cancel the trailing debounced invocation.
 * jQuery(window).on('popstate', debounced.cancel);
 */
function debounce(func, wait, options) {
  var lastArgs,
      lastThis,
      maxWait,
      result,
      timerId,
      lastCallTime,
      lastInvokeTime = 0,
      leading = false,
      maxing = false,
      trailing = true;

  if (typeof func != 'function') {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  wait = toNumber(wait) || 0;
  if (isObject(options)) {
    leading = !!options.leading;
    maxing = 'maxWait' in options;
    maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
    trailing = 'trailing' in options ? !!options.trailing : trailing;
  }

  function invokeFunc(time) {
    var args = lastArgs,
        thisArg = lastThis;

    lastArgs = lastThis = undefined;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }

  function leadingEdge(time) {
    // Reset any `maxWait` timer.
    lastInvokeTime = time;
    // Start the timer for the trailing edge.
    timerId = setTimeout(timerExpired, wait);
    // Invoke the leading edge.
    return leading ? invokeFunc(time) : result;
  }

  function remainingWait(time) {
    var timeSinceLastCall = time - lastCallTime,
        timeSinceLastInvoke = time - lastInvokeTime,
        timeWaiting = wait - timeSinceLastCall;

    return maxing
      ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke)
      : timeWaiting;
  }

  function shouldInvoke(time) {
    var timeSinceLastCall = time - lastCallTime,
        timeSinceLastInvoke = time - lastInvokeTime;

    // Either this is the first call, activity has stopped and we're at the
    // trailing edge, the system time has gone backwards and we're treating
    // it as the trailing edge, or we've hit the `maxWait` limit.
    return (lastCallTime === undefined || (timeSinceLastCall >= wait) ||
      (timeSinceLastCall < 0) || (maxing && timeSinceLastInvoke >= maxWait));
  }

  function timerExpired() {
    var time = now();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    // Restart the timer.
    timerId = setTimeout(timerExpired, remainingWait(time));
  }

  function trailingEdge(time) {
    timerId = undefined;

    // Only invoke if we have `lastArgs` which means `func` has been
    // debounced at least once.
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = undefined;
    return result;
  }

  function cancel() {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timerId = undefined;
  }

  function flush() {
    return timerId === undefined ? result : trailingEdge(now());
  }

  function debounced() {
    var time = now(),
        isInvoking = shouldInvoke(time);

    lastArgs = arguments;
    lastThis = this;
    lastCallTime = time;

    if (isInvoking) {
      if (timerId === undefined) {
        return leadingEdge(lastCallTime);
      }
      if (maxing) {
        // Handle invocations in a tight loop.
        clearTimeout(timerId);
        timerId = setTimeout(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timerId === undefined) {
      timerId = setTimeout(timerExpired, wait);
    }
    return result;
  }
  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}

module.exports = debounce;

},{"./isObject":16,"./now":19,"./toNumber":21}],16:[function(require,module,exports){
/**
 * Checks if `value` is the
 * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
 * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an object, else `false`.
 * @example
 *
 * _.isObject({});
 * // => true
 *
 * _.isObject([1, 2, 3]);
 * // => true
 *
 * _.isObject(_.noop);
 * // => true
 *
 * _.isObject(null);
 * // => false
 */
function isObject(value) {
  var type = typeof value;
  return value != null && (type == 'object' || type == 'function');
}

module.exports = isObject;

},{}],17:[function(require,module,exports){
/**
 * Checks if `value` is object-like. A value is object-like if it's not `null`
 * and has a `typeof` result of "object".
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
 * @example
 *
 * _.isObjectLike({});
 * // => true
 *
 * _.isObjectLike([1, 2, 3]);
 * // => true
 *
 * _.isObjectLike(_.noop);
 * // => false
 *
 * _.isObjectLike(null);
 * // => false
 */
function isObjectLike(value) {
  return value != null && typeof value == 'object';
}

module.exports = isObjectLike;

},{}],18:[function(require,module,exports){
var baseGetTag = require('./_baseGetTag'),
    isObjectLike = require('./isObjectLike');

/** `Object#toString` result references. */
var symbolTag = '[object Symbol]';

/**
 * Checks if `value` is classified as a `Symbol` primitive or object.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
 * @example
 *
 * _.isSymbol(Symbol.iterator);
 * // => true
 *
 * _.isSymbol('abc');
 * // => false
 */
function isSymbol(value) {
  return typeof value == 'symbol' ||
    (isObjectLike(value) && baseGetTag(value) == symbolTag);
}

module.exports = isSymbol;

},{"./_baseGetTag":8,"./isObjectLike":17}],19:[function(require,module,exports){
var root = require('./_root');

/**
 * Gets the timestamp of the number of milliseconds that have elapsed since
 * the Unix epoch (1 January 1970 00:00:00 UTC).
 *
 * @static
 * @memberOf _
 * @since 2.4.0
 * @category Date
 * @returns {number} Returns the timestamp.
 * @example
 *
 * _.defer(function(stamp) {
 *   console.log(_.now() - stamp);
 * }, _.now());
 * // => Logs the number of milliseconds it took for the deferred invocation.
 */
var now = function() {
  return root.Date.now();
};

module.exports = now;

},{"./_root":13}],20:[function(require,module,exports){
var debounce = require('./debounce'),
    isObject = require('./isObject');

/** Error message constants. */
var FUNC_ERROR_TEXT = 'Expected a function';

/**
 * Creates a throttled function that only invokes `func` at most once per
 * every `wait` milliseconds. The throttled function comes with a `cancel`
 * method to cancel delayed `func` invocations and a `flush` method to
 * immediately invoke them. Provide `options` to indicate whether `func`
 * should be invoked on the leading and/or trailing edge of the `wait`
 * timeout. The `func` is invoked with the last arguments provided to the
 * throttled function. Subsequent calls to the throttled function return the
 * result of the last `func` invocation.
 *
 * **Note:** If `leading` and `trailing` options are `true`, `func` is
 * invoked on the trailing edge of the timeout only if the throttled function
 * is invoked more than once during the `wait` timeout.
 *
 * If `wait` is `0` and `leading` is `false`, `func` invocation is deferred
 * until to the next tick, similar to `setTimeout` with a timeout of `0`.
 *
 * See [David Corbacho's article](https://css-tricks.com/debouncing-throttling-explained-examples/)
 * for details over the differences between `_.throttle` and `_.debounce`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Function
 * @param {Function} func The function to throttle.
 * @param {number} [wait=0] The number of milliseconds to throttle invocations to.
 * @param {Object} [options={}] The options object.
 * @param {boolean} [options.leading=true]
 *  Specify invoking on the leading edge of the timeout.
 * @param {boolean} [options.trailing=true]
 *  Specify invoking on the trailing edge of the timeout.
 * @returns {Function} Returns the new throttled function.
 * @example
 *
 * // Avoid excessively updating the position while scrolling.
 * jQuery(window).on('scroll', _.throttle(updatePosition, 100));
 *
 * // Invoke `renewToken` when the click event is fired, but not more than once every 5 minutes.
 * var throttled = _.throttle(renewToken, 300000, { 'trailing': false });
 * jQuery(element).on('click', throttled);
 *
 * // Cancel the trailing throttled invocation.
 * jQuery(window).on('popstate', throttled.cancel);
 */
function throttle(func, wait, options) {
  var leading = true,
      trailing = true;

  if (typeof func != 'function') {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  if (isObject(options)) {
    leading = 'leading' in options ? !!options.leading : leading;
    trailing = 'trailing' in options ? !!options.trailing : trailing;
  }
  return debounce(func, wait, {
    'leading': leading,
    'maxWait': wait,
    'trailing': trailing
  });
}

module.exports = throttle;

},{"./debounce":15,"./isObject":16}],21:[function(require,module,exports){
var baseTrim = require('./_baseTrim'),
    isObject = require('./isObject'),
    isSymbol = require('./isSymbol');

/** Used as references for various `Number` constants. */
var NAN = 0 / 0;

/** Used to detect bad signed hexadecimal string values. */
var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;

/** Used to detect binary string values. */
var reIsBinary = /^0b[01]+$/i;

/** Used to detect octal string values. */
var reIsOctal = /^0o[0-7]+$/i;

/** Built-in method references without a dependency on `root`. */
var freeParseInt = parseInt;

/**
 * Converts `value` to a number.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to process.
 * @returns {number} Returns the number.
 * @example
 *
 * _.toNumber(3.2);
 * // => 3.2
 *
 * _.toNumber(Number.MIN_VALUE);
 * // => 5e-324
 *
 * _.toNumber(Infinity);
 * // => Infinity
 *
 * _.toNumber('3.2');
 * // => 3.2
 */
function toNumber(value) {
  if (typeof value == 'number') {
    return value;
  }
  if (isSymbol(value)) {
    return NAN;
  }
  if (isObject(value)) {
    var other = typeof value.valueOf == 'function' ? value.valueOf() : value;
    value = isObject(other) ? (other + '') : other;
  }
  if (typeof value != 'string') {
    return value === 0 ? value : +value;
  }
  value = baseTrim(value);
  var isBinary = reIsBinary.test(value);
  return (isBinary || reIsOctal.test(value))
    ? freeParseInt(value.slice(2), isBinary ? 2 : 8)
    : (reIsBadHex.test(value) ? NAN : +value);
}

module.exports = toNumber;

},{"./_baseTrim":9,"./isObject":16,"./isSymbol":18}],22:[function(require,module,exports){
/**
 * default settings
 *
 * @author Zongmin Lei<leizongmin@gmail.com>
 */

var FilterCSS = require("cssfilter").FilterCSS;
var getDefaultCSSWhiteList = require("cssfilter").getDefaultWhiteList;
var _ = require("./util");

function getDefaultWhiteList() {
  return {
    a: ["target", "href", "title"],
    abbr: ["title"],
    address: [],
    area: ["shape", "coords", "href", "alt"],
    article: [],
    aside: [],
    audio: [
      "autoplay",
      "controls",
      "crossorigin",
      "loop",
      "muted",
      "preload",
      "src",
    ],
    b: [],
    bdi: ["dir"],
    bdo: ["dir"],
    big: [],
    blockquote: ["cite"],
    br: [],
    caption: [],
    center: [],
    cite: [],
    code: [],
    col: ["align", "valign", "span", "width"],
    colgroup: ["align", "valign", "span", "width"],
    dd: [],
    del: ["datetime"],
    details: ["open"],
    div: [],
    dl: [],
    dt: [],
    em: [],
    figcaption: [],
    figure: [],
    font: ["color", "size", "face"],
    footer: [],
    h1: [],
    h2: [],
    h3: [],
    h4: [],
    h5: [],
    h6: [],
    header: [],
    hr: [],
    i: [],
    img: ["src", "alt", "title", "width", "height"],
    ins: ["datetime"],
    li: [],
    mark: [],
    nav: [],
    ol: [],
    p: [],
    pre: [],
    s: [],
    section: [],
    small: [],
    span: [],
    sub: [],
    summary: [],
    sup: [],
    strong: [],
    strike: [],
    table: ["width", "border", "align", "valign"],
    tbody: ["align", "valign"],
    td: ["width", "rowspan", "colspan", "align", "valign"],
    tfoot: ["align", "valign"],
    th: ["width", "rowspan", "colspan", "align", "valign"],
    thead: ["align", "valign"],
    tr: ["rowspan", "align", "valign"],
    tt: [],
    u: [],
    ul: [],
    video: [
      "autoplay",
      "controls",
      "crossorigin",
      "loop",
      "muted",
      "playsinline",
      "poster",
      "preload",
      "src",
      "height",
      "width",
    ],
  };
}

var defaultCSSFilter = new FilterCSS();

/**
 * default onTag function
 *
 * @param {String} tag
 * @param {String} html
 * @param {Object} options
 * @return {String}
 */
function onTag(tag, html, options) {
  // do nothing
}

/**
 * default onIgnoreTag function
 *
 * @param {String} tag
 * @param {String} html
 * @param {Object} options
 * @return {String}
 */
function onIgnoreTag(tag, html, options) {
  // do nothing
}

/**
 * default onTagAttr function
 *
 * @param {String} tag
 * @param {String} name
 * @param {String} value
 * @return {String}
 */
function onTagAttr(tag, name, value) {
  // do nothing
}

/**
 * default onIgnoreTagAttr function
 *
 * @param {String} tag
 * @param {String} name
 * @param {String} value
 * @return {String}
 */
function onIgnoreTagAttr(tag, name, value) {
  // do nothing
}

/**
 * default escapeHtml function
 *
 * @param {String} html
 */
function escapeHtml(html) {
  return html.replace(REGEXP_LT, "&lt;").replace(REGEXP_GT, "&gt;");
}

/**
 * default safeAttrValue function
 *
 * @param {String} tag
 * @param {String} name
 * @param {String} value
 * @param {Object} cssFilter
 * @return {String}
 */
function safeAttrValue(tag, name, value, cssFilter) {
  // unescape attribute value firstly
  value = friendlyAttrValue(value);

  if (name === "href" || name === "src") {
    // filter `href` and `src` attribute
    // only allow the value that starts with `http://` | `https://` | `mailto:` | `/` | `#`
    value = _.trim(value);
    if (value === "#") return "#";
    if (
      !(
        value.substr(0, 7) === "http://" ||
        value.substr(0, 8) === "https://" ||
        value.substr(0, 7) === "mailto:" ||
        value.substr(0, 4) === "tel:" ||
        value.substr(0, 11) === "data:image/" ||
        value.substr(0, 6) === "ftp://" ||
        value.substr(0, 2) === "./" ||
        value.substr(0, 3) === "../" ||
        value[0] === "#" ||
        value[0] === "/"
      )
    ) {
      return "";
    }
  } else if (name === "background") {
    // filter `background` attribute (maybe no use)
    // `javascript:`
    REGEXP_DEFAULT_ON_TAG_ATTR_4.lastIndex = 0;
    if (REGEXP_DEFAULT_ON_TAG_ATTR_4.test(value)) {
      return "";
    }
  } else if (name === "style") {
    // `expression()`
    REGEXP_DEFAULT_ON_TAG_ATTR_7.lastIndex = 0;
    if (REGEXP_DEFAULT_ON_TAG_ATTR_7.test(value)) {
      return "";
    }
    // `url()`
    REGEXP_DEFAULT_ON_TAG_ATTR_8.lastIndex = 0;
    if (REGEXP_DEFAULT_ON_TAG_ATTR_8.test(value)) {
      REGEXP_DEFAULT_ON_TAG_ATTR_4.lastIndex = 0;
      if (REGEXP_DEFAULT_ON_TAG_ATTR_4.test(value)) {
        return "";
      }
    }
    if (cssFilter !== false) {
      cssFilter = cssFilter || defaultCSSFilter;
      value = cssFilter.process(value);
    }
  }

  // escape `<>"` before returns
  value = escapeAttrValue(value);
  return value;
}

// RegExp list
var REGEXP_LT = /</g;
var REGEXP_GT = />/g;
var REGEXP_QUOTE = /"/g;
var REGEXP_QUOTE_2 = /&quot;/g;
var REGEXP_ATTR_VALUE_1 = /&#([a-zA-Z0-9]*);?/gim;
var REGEXP_ATTR_VALUE_COLON = /&colon;?/gim;
var REGEXP_ATTR_VALUE_NEWLINE = /&newline;?/gim;
// var REGEXP_DEFAULT_ON_TAG_ATTR_3 = /\/\*|\*\//gm;
var REGEXP_DEFAULT_ON_TAG_ATTR_4 =
  /((j\s*a\s*v\s*a|v\s*b|l\s*i\s*v\s*e)\s*s\s*c\s*r\s*i\s*p\s*t\s*|m\s*o\s*c\s*h\s*a):/gi;
// var REGEXP_DEFAULT_ON_TAG_ATTR_5 = /^[\s"'`]*(d\s*a\s*t\s*a\s*)\:/gi;
// var REGEXP_DEFAULT_ON_TAG_ATTR_6 = /^[\s"'`]*(d\s*a\s*t\s*a\s*)\:\s*image\//gi;
var REGEXP_DEFAULT_ON_TAG_ATTR_7 =
  /e\s*x\s*p\s*r\s*e\s*s\s*s\s*i\s*o\s*n\s*\(.*/gi;
var REGEXP_DEFAULT_ON_TAG_ATTR_8 = /u\s*r\s*l\s*\(.*/gi;

/**
 * escape double quote
 *
 * @param {String} str
 * @return {String} str
 */
function escapeQuote(str) {
  return str.replace(REGEXP_QUOTE, "&quot;");
}

/**
 * unescape double quote
 *
 * @param {String} str
 * @return {String} str
 */
function unescapeQuote(str) {
  return str.replace(REGEXP_QUOTE_2, '"');
}

/**
 * escape html entities
 *
 * @param {String} str
 * @return {String}
 */
function escapeHtmlEntities(str) {
  return str.replace(REGEXP_ATTR_VALUE_1, function replaceUnicode(str, code) {
    return code[0] === "x" || code[0] === "X"
      ? String.fromCharCode(parseInt(code.substr(1), 16))
      : String.fromCharCode(parseInt(code, 10));
  });
}

/**
 * escape html5 new danger entities
 *
 * @param {String} str
 * @return {String}
 */
function escapeDangerHtml5Entities(str) {
  return str
    .replace(REGEXP_ATTR_VALUE_COLON, ":")
    .replace(REGEXP_ATTR_VALUE_NEWLINE, " ");
}

/**
 * clear nonprintable characters
 *
 * @param {String} str
 * @return {String}
 */
function clearNonPrintableCharacter(str) {
  var str2 = "";
  for (var i = 0, len = str.length; i < len; i++) {
    str2 += str.charCodeAt(i) < 32 ? " " : str.charAt(i);
  }
  return _.trim(str2);
}

/**
 * get friendly attribute value
 *
 * @param {String} str
 * @return {String}
 */
function friendlyAttrValue(str) {
  str = unescapeQuote(str);
  str = escapeHtmlEntities(str);
  str = escapeDangerHtml5Entities(str);
  str = clearNonPrintableCharacter(str);
  return str;
}

/**
 * unescape attribute value
 *
 * @param {String} str
 * @return {String}
 */
function escapeAttrValue(str) {
  str = escapeQuote(str);
  str = escapeHtml(str);
  return str;
}

/**
 * `onIgnoreTag` function for removing all the tags that are not in whitelist
 */
function onIgnoreTagStripAll() {
  return "";
}

/**
 * remove tag body
 * specify a `tags` list, if the tag is not in the `tags` list then process by the specify function (optional)
 *
 * @param {array} tags
 * @param {function} next
 */
function StripTagBody(tags, next) {
  if (typeof next !== "function") {
    next = function () {};
  }

  var isRemoveAllTag = !Array.isArray(tags);
  function isRemoveTag(tag) {
    if (isRemoveAllTag) return true;
    return _.indexOf(tags, tag) !== -1;
  }

  var removeList = [];
  var posStart = false;

  return {
    onIgnoreTag: function (tag, html, options) {
      if (isRemoveTag(tag)) {
        if (options.isClosing) {
          var ret = "[/removed]";
          var end = options.position + ret.length;
          removeList.push([
            posStart !== false ? posStart : options.position,
            end,
          ]);
          posStart = false;
          return ret;
        } else {
          if (!posStart) {
            posStart = options.position;
          }
          return "[removed]";
        }
      } else {
        return next(tag, html, options);
      }
    },
    remove: function (html) {
      var rethtml = "";
      var lastPos = 0;
      _.forEach(removeList, function (pos) {
        rethtml += html.slice(lastPos, pos[0]);
        lastPos = pos[1];
      });
      rethtml += html.slice(lastPos);
      return rethtml;
    },
  };
}

/**
 * remove html comments
 *
 * @param {String} html
 * @return {String}
 */
function stripCommentTag(html) {
  var retHtml = "";
  var lastPos = 0;
  while (lastPos < html.length) {
    var i = html.indexOf("<!--", lastPos);
    if (i === -1) {
      retHtml += html.slice(lastPos);
      break;
    }
    retHtml += html.slice(lastPos, i);
    var j = html.indexOf("-->", i);
    if (j === -1) {
      break;
    }
    lastPos = j + 3;
  }
  return retHtml;
}

/**
 * remove invisible characters
 *
 * @param {String} html
 * @return {String}
 */
function stripBlankChar(html) {
  var chars = html.split("");
  chars = chars.filter(function (char) {
    var c = char.charCodeAt(0);
    if (c === 127) return false;
    if (c <= 31) {
      if (c === 10 || c === 13) return true;
      return false;
    }
    return true;
  });
  return chars.join("");
}

exports.whiteList = getDefaultWhiteList();
exports.getDefaultWhiteList = getDefaultWhiteList;
exports.onTag = onTag;
exports.onIgnoreTag = onIgnoreTag;
exports.onTagAttr = onTagAttr;
exports.onIgnoreTagAttr = onIgnoreTagAttr;
exports.safeAttrValue = safeAttrValue;
exports.escapeHtml = escapeHtml;
exports.escapeQuote = escapeQuote;
exports.unescapeQuote = unescapeQuote;
exports.escapeHtmlEntities = escapeHtmlEntities;
exports.escapeDangerHtml5Entities = escapeDangerHtml5Entities;
exports.clearNonPrintableCharacter = clearNonPrintableCharacter;
exports.friendlyAttrValue = friendlyAttrValue;
exports.escapeAttrValue = escapeAttrValue;
exports.onIgnoreTagStripAll = onIgnoreTagStripAll;
exports.StripTagBody = StripTagBody;
exports.stripCommentTag = stripCommentTag;
exports.stripBlankChar = stripBlankChar;
exports.cssFilter = defaultCSSFilter;
exports.getDefaultCSSWhiteList = getDefaultCSSWhiteList;

},{"./util":25,"cssfilter":4}],23:[function(require,module,exports){
/**
 * xss
 *
 * @author Zongmin Lei<leizongmin@gmail.com>
 */

var DEFAULT = require("./default");
var parser = require("./parser");
var FilterXSS = require("./xss");

/**
 * filter xss function
 *
 * @param {String} html
 * @param {Object} options { whiteList, onTag, onTagAttr, onIgnoreTag, onIgnoreTagAttr, safeAttrValue, escapeHtml }
 * @return {String}
 */
function filterXSS(html, options) {
  var xss = new FilterXSS(options);
  return xss.process(html);
}

exports = module.exports = filterXSS;
exports.filterXSS = filterXSS;
exports.FilterXSS = FilterXSS;

(function () {
  for (var i in DEFAULT) {
    exports[i] = DEFAULT[i];
  }
  for (var j in parser) {
    exports[j] = parser[j];
  }
})();

// using `xss` on the browser, output `filterXSS` to the globals
if (typeof window !== "undefined") {
  window.filterXSS = module.exports;
}

// using `xss` on the WebWorker, output `filterXSS` to the globals
function isWorkerEnv() {
  return (
    typeof self !== "undefined" &&
    typeof DedicatedWorkerGlobalScope !== "undefined" &&
    self instanceof DedicatedWorkerGlobalScope
  );
}
if (isWorkerEnv()) {
  self.filterXSS = module.exports;
}

},{"./default":22,"./parser":24,"./xss":26}],24:[function(require,module,exports){
/**
 * Simple HTML Parser
 *
 * @author Zongmin Lei<leizongmin@gmail.com>
 */

var _ = require("./util");

/**
 * get tag name
 *
 * @param {String} html e.g. '<a hef="#">'
 * @return {String}
 */
function getTagName(html) {
  var i = _.spaceIndex(html);
  var tagName;
  if (i === -1) {
    tagName = html.slice(1, -1);
  } else {
    tagName = html.slice(1, i + 1);
  }
  tagName = _.trim(tagName).toLowerCase();
  if (tagName.slice(0, 1) === "/") tagName = tagName.slice(1);
  if (tagName.slice(-1) === "/") tagName = tagName.slice(0, -1);
  return tagName;
}

/**
 * is close tag?
 *
 * @param {String} html 如：'<a hef="#">'
 * @return {Boolean}
 */
function isClosing(html) {
  return html.slice(0, 2) === "</";
}

/**
 * parse input html and returns processed html
 *
 * @param {String} html
 * @param {Function} onTag e.g. function (sourcePosition, position, tag, html, isClosing)
 * @param {Function} escapeHtml
 * @return {String}
 */
function parseTag(html, onTag, escapeHtml) {
  "use strict";

  var rethtml = "";
  var lastPos = 0;
  var tagStart = false;
  var quoteStart = false;
  var currentPos = 0;
  var len = html.length;
  var currentTagName = "";
  var currentHtml = "";

  chariterator: for (currentPos = 0; currentPos < len; currentPos++) {
    var c = html.charAt(currentPos);
    if (tagStart === false) {
      if (c === "<") {
        tagStart = currentPos;
        continue;
      }
    } else {
      if (quoteStart === false) {
        if (c === "<") {
          rethtml += escapeHtml(html.slice(lastPos, currentPos));
          tagStart = currentPos;
          lastPos = currentPos;
          continue;
        }
        if (c === ">" || currentPos === len - 1) {
          rethtml += escapeHtml(html.slice(lastPos, tagStart));
          currentHtml = html.slice(tagStart, currentPos + 1);
          currentTagName = getTagName(currentHtml);
          rethtml += onTag(
            tagStart,
            rethtml.length,
            currentTagName,
            currentHtml,
            isClosing(currentHtml)
          );
          lastPos = currentPos + 1;
          tagStart = false;
          continue;
        }
        if (c === '"' || c === "'") {
          var i = 1;
          var ic = html.charAt(currentPos - i);

          while (ic.trim() === "" || ic === "=") {
            if (ic === "=") {
              quoteStart = c;
              continue chariterator;
            }
            ic = html.charAt(currentPos - ++i);
          }
        }
      } else {
        if (c === quoteStart) {
          quoteStart = false;
          continue;
        }
      }
    }
  }
  if (lastPos < len) {
    rethtml += escapeHtml(html.substr(lastPos));
  }

  return rethtml;
}

var REGEXP_ILLEGAL_ATTR_NAME = /[^a-zA-Z0-9\\_:.-]/gim;

/**
 * parse input attributes and returns processed attributes
 *
 * @param {String} html e.g. `href="#" target="_blank"`
 * @param {Function} onAttr e.g. `function (name, value)`
 * @return {String}
 */
function parseAttr(html, onAttr) {
  "use strict";

  var lastPos = 0;
  var lastMarkPos = 0;
  var retAttrs = [];
  var tmpName = false;
  var len = html.length;

  function addAttr(name, value) {
    name = _.trim(name);
    name = name.replace(REGEXP_ILLEGAL_ATTR_NAME, "").toLowerCase();
    if (name.length < 1) return;
    var ret = onAttr(name, value || "");
    if (ret) retAttrs.push(ret);
  }

  // 逐个分析字符
  for (var i = 0; i < len; i++) {
    var c = html.charAt(i);
    var v, j;
    if (tmpName === false && c === "=") {
      tmpName = html.slice(lastPos, i);
      lastPos = i + 1;
      lastMarkPos = html.charAt(lastPos) === '"' || html.charAt(lastPos) === "'" ? lastPos : findNextQuotationMark(html, i + 1);
      continue;
    }
    if (tmpName !== false) {
      if (
        i === lastMarkPos
      ) {
        j = html.indexOf(c, i + 1);
        if (j === -1) {
          break;
        } else {
          v = _.trim(html.slice(lastMarkPos + 1, j));
          addAttr(tmpName, v);
          tmpName = false;
          i = j;
          lastPos = i + 1;
          continue;
        }
      }
    }
    if (/\s|\n|\t/.test(c)) {
      html = html.replace(/\s|\n|\t/g, " ");
      if (tmpName === false) {
        j = findNextEqual(html, i);
        if (j === -1) {
          v = _.trim(html.slice(lastPos, i));
          addAttr(v);
          tmpName = false;
          lastPos = i + 1;
          continue;
        } else {
          i = j - 1;
          continue;
        }
      } else {
        j = findBeforeEqual(html, i - 1);
        if (j === -1) {
          v = _.trim(html.slice(lastPos, i));
          v = stripQuoteWrap(v);
          addAttr(tmpName, v);
          tmpName = false;
          lastPos = i + 1;
          continue;
        } else {
          continue;
        }
      }
    }
  }

  if (lastPos < html.length) {
    if (tmpName === false) {
      addAttr(html.slice(lastPos));
    } else {
      addAttr(tmpName, stripQuoteWrap(_.trim(html.slice(lastPos))));
    }
  }

  return _.trim(retAttrs.join(" "));
}

function findNextEqual(str, i) {
  for (; i < str.length; i++) {
    var c = str[i];
    if (c === " ") continue;
    if (c === "=") return i;
    return -1;
  }
}

function findNextQuotationMark(str, i) {
  for (; i < str.length; i++) {
    var c = str[i];
    if (c === " ") continue;
    if (c === "'" || c === '"') return i;
    return -1;
  }
}

function findBeforeEqual(str, i) {
  for (; i > 0; i--) {
    var c = str[i];
    if (c === " ") continue;
    if (c === "=") return i;
    return -1;
  }
}

function isQuoteWrapString(text) {
  if (
    (text[0] === '"' && text[text.length - 1] === '"') ||
    (text[0] === "'" && text[text.length - 1] === "'")
  ) {
    return true;
  } else {
    return false;
  }
}

function stripQuoteWrap(text) {
  if (isQuoteWrapString(text)) {
    return text.substr(1, text.length - 2);
  } else {
    return text;
  }
}

exports.parseTag = parseTag;
exports.parseAttr = parseAttr;

},{"./util":25}],25:[function(require,module,exports){
module.exports = {
  indexOf: function (arr, item) {
    var i, j;
    if (Array.prototype.indexOf) {
      return arr.indexOf(item);
    }
    for (i = 0, j = arr.length; i < j; i++) {
      if (arr[i] === item) {
        return i;
      }
    }
    return -1;
  },
  forEach: function (arr, fn, scope) {
    var i, j;
    if (Array.prototype.forEach) {
      return arr.forEach(fn, scope);
    }
    for (i = 0, j = arr.length; i < j; i++) {
      fn.call(scope, arr[i], i, arr);
    }
  },
  trim: function (str) {
    if (String.prototype.trim) {
      return str.trim();
    }
    return str.replace(/(^\s*)|(\s*$)/g, "");
  },
  spaceIndex: function (str) {
    var reg = /\s|\n|\t/;
    var match = reg.exec(str);
    return match ? match.index : -1;
  },
};

},{}],26:[function(require,module,exports){
/**
 * filter xss
 *
 * @author Zongmin Lei<leizongmin@gmail.com>
 */

var FilterCSS = require("cssfilter").FilterCSS;
var DEFAULT = require("./default");
var parser = require("./parser");
var parseTag = parser.parseTag;
var parseAttr = parser.parseAttr;
var _ = require("./util");

/**
 * returns `true` if the input value is `undefined` or `null`
 *
 * @param {Object} obj
 * @return {Boolean}
 */
function isNull(obj) {
  return obj === undefined || obj === null;
}

/**
 * get attributes for a tag
 *
 * @param {String} html
 * @return {Object}
 *   - {String} html
 *   - {Boolean} closing
 */
function getAttrs(html) {
  var i = _.spaceIndex(html);
  if (i === -1) {
    return {
      html: "",
      closing: html[html.length - 2] === "/",
    };
  }
  html = _.trim(html.slice(i + 1, -1));
  var isClosing = html[html.length - 1] === "/";
  if (isClosing) html = _.trim(html.slice(0, -1));
  return {
    html: html,
    closing: isClosing,
  };
}

/**
 * shallow copy
 *
 * @param {Object} obj
 * @return {Object}
 */
function shallowCopyObject(obj) {
  var ret = {};
  for (var i in obj) {
    ret[i] = obj[i];
  }
  return ret;
}

function keysToLowerCase(obj) {
  var ret = {};
  for (var i in obj) {
    if (Array.isArray(obj[i])) {
      ret[i.toLowerCase()] = obj[i].map(function (item) {
        return item.toLowerCase();
      });
    } else {
      ret[i.toLowerCase()] = obj[i];
    }
  }
  return ret;
}

/**
 * FilterXSS class
 *
 * @param {Object} options
 *        whiteList (or allowList), onTag, onTagAttr, onIgnoreTag,
 *        onIgnoreTagAttr, safeAttrValue, escapeHtml
 *        stripIgnoreTagBody, allowCommentTag, stripBlankChar
 *        css{whiteList, onAttr, onIgnoreAttr} `css=false` means don't use `cssfilter`
 */
function FilterXSS(options) {
  options = shallowCopyObject(options || {});

  if (options.stripIgnoreTag) {
    if (options.onIgnoreTag) {
      console.error(
        'Notes: cannot use these two options "stripIgnoreTag" and "onIgnoreTag" at the same time'
      );
    }
    options.onIgnoreTag = DEFAULT.onIgnoreTagStripAll;
  }
  if (options.whiteList || options.allowList) {
    options.whiteList = keysToLowerCase(options.whiteList || options.allowList);
  } else {
    options.whiteList = DEFAULT.whiteList;
  }

  options.onTag = options.onTag || DEFAULT.onTag;
  options.onTagAttr = options.onTagAttr || DEFAULT.onTagAttr;
  options.onIgnoreTag = options.onIgnoreTag || DEFAULT.onIgnoreTag;
  options.onIgnoreTagAttr = options.onIgnoreTagAttr || DEFAULT.onIgnoreTagAttr;
  options.safeAttrValue = options.safeAttrValue || DEFAULT.safeAttrValue;
  options.escapeHtml = options.escapeHtml || DEFAULT.escapeHtml;
  this.options = options;

  if (options.css === false) {
    this.cssFilter = false;
  } else {
    options.css = options.css || {};
    this.cssFilter = new FilterCSS(options.css);
  }
}

/**
 * start process and returns result
 *
 * @param {String} html
 * @return {String}
 */
FilterXSS.prototype.process = function (html) {
  // compatible with the input
  html = html || "";
  html = html.toString();
  if (!html) return "";

  var me = this;
  var options = me.options;
  var whiteList = options.whiteList;
  var onTag = options.onTag;
  var onIgnoreTag = options.onIgnoreTag;
  var onTagAttr = options.onTagAttr;
  var onIgnoreTagAttr = options.onIgnoreTagAttr;
  var safeAttrValue = options.safeAttrValue;
  var escapeHtml = options.escapeHtml;
  var cssFilter = me.cssFilter;

  // remove invisible characters
  if (options.stripBlankChar) {
    html = DEFAULT.stripBlankChar(html);
  }

  // remove html comments
  if (!options.allowCommentTag) {
    html = DEFAULT.stripCommentTag(html);
  }

  // if enable stripIgnoreTagBody
  var stripIgnoreTagBody = false;
  if (options.stripIgnoreTagBody) {
    stripIgnoreTagBody = DEFAULT.StripTagBody(
      options.stripIgnoreTagBody,
      onIgnoreTag
    );
    onIgnoreTag = stripIgnoreTagBody.onIgnoreTag;
  }

  var retHtml = parseTag(
    html,
    function (sourcePosition, position, tag, html, isClosing) {
      var info = {
        sourcePosition: sourcePosition,
        position: position,
        isClosing: isClosing,
        isWhite: Object.prototype.hasOwnProperty.call(whiteList, tag),
      };

      // call `onTag()`
      var ret = onTag(tag, html, info);
      if (!isNull(ret)) return ret;

      if (info.isWhite) {
        if (info.isClosing) {
          return "</" + tag + ">";
        }

        var attrs = getAttrs(html);
        var whiteAttrList = whiteList[tag];
        var attrsHtml = parseAttr(attrs.html, function (name, value) {
          // call `onTagAttr()`
          var isWhiteAttr = _.indexOf(whiteAttrList, name) !== -1;
          var ret = onTagAttr(tag, name, value, isWhiteAttr);
          if (!isNull(ret)) return ret;

          if (isWhiteAttr) {
            // call `safeAttrValue()`
            value = safeAttrValue(tag, name, value, cssFilter);
            if (value) {
              return name + '="' + value + '"';
            } else {
              return name;
            }
          } else {
            // call `onIgnoreTagAttr()`
            ret = onIgnoreTagAttr(tag, name, value, isWhiteAttr);
            if (!isNull(ret)) return ret;
            return;
          }
        });

        // build new tag html
        html = "<" + tag;
        if (attrsHtml) html += " " + attrsHtml;
        if (attrs.closing) html += " /";
        html += ">";
        return html;
      } else {
        // call `onIgnoreTag()`
        ret = onIgnoreTag(tag, html, info);
        if (!isNull(ret)) return ret;
        return escapeHtml(html);
      }
    },
    escapeHtml
  );

  // if enable stripIgnoreTagBody
  if (stripIgnoreTagBody) {
    retHtml = stripIgnoreTagBody.remove(retHtml);
  }

  return retHtml;
};

module.exports = FilterXSS;

},{"./default":22,"./parser":24,"./util":25,"cssfilter":4}]},{},[1])

//# sourceMappingURL=mtm.min.js.map
