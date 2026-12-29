# Commerce platform — service inventory (60 components)

The service list is grouped by business domain; after `->` is the downstream it calls synchronously or asynchronously. Data stores and external systems also count as components.

## Edge layer

- cdn -> waf
- waf -> api-gateway
- api-gateway -> bff-web, bff-app, auth-service, rate-limiter
- bff-web -> catalog-service, search-service, cart-service, checkout-service, user-service
- bff-app -> catalog-service, cart-service, checkout-service, order-service, notification-service
- auth-service -> user-service, session-store, risk-engine
- rate-limiter

## Account domain

- user-service -> profile-service
- profile-service
- session-store
- risk-engine
- kyc-service -> risk-engine

## Catalog domain

- catalog-service -> pricing-service, inventory-service
- search-service -> search-index
- search-index
- pricing-service -> promotion-service
- promotion-service
- inventory-service -> inventory-cache, event-bus
- inventory-cache

## Order domain

- cart-service -> pricing-service, inventory-service
- checkout-service -> order-service, payment-service, tax-service, risk-engine
- order-service -> order-db, event-bus, invoice-service
- order-db
- payment-service -> payment-db, card-network, bank-gateway, event-bus
- payment-db
- refund-service -> payment-service, order-service
- invoice-service
- tax-service

## Fulfillment domain

- warehouse-service -> inventory-service
- shipping-service -> carrier-adapter, tracking-service
- carrier-adapter -> carrier-api
- tracking-service
- returns-service -> refund-service, warehouse-service

## Reachout domain

- notification-service -> template-service, email-sender, sms-sender, push-sender
- email-sender -> email-provider
- sms-sender -> sms-provider
- push-sender
- template-service

## Data platform

- event-bus -> stream-processor, shipping-service, notification-service, warehouse-service
- cdc-connector -> event-bus
- stream-processor -> feature-store, data-lake
- feature-store
- data-lake -> warehouse
- warehouse -> bi-dashboard
- bi-dashboard
- recommendation-service -> feature-store, ml-serving
- ml-serving

## Platform and Ops

- config-service
- secrets-vault
- service-mesh -> metrics, tracing
- metrics -> alert-manager
- log-pipeline -> data-lake
- tracing
- alert-manager
- feature-flags

## External systems

- card-network
- bank-gateway
- carrier-api
- sms-provider
- email-provider
