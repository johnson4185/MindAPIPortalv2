import type { Plugin } from '@/types/plugin.types'
import {
  KeyRound, Key, ShieldCheck, Lock, Building2,
  Gauge, Activity, Cpu, Package, HardDrive,
  ArrowRightLeft, Repeat2, Hash,
  FileCheck2, Ban, Globe,
  BarChart2, Server, GitMerge, FileText,
} from 'lucide-react'

export const mockPlugins: Plugin[] = [
  { id: 'plg_001', name: 'JWT Auth',           slug: 'jwt',                   category: 'auth',          icon: KeyRound,        description: 'Validate JWT tokens with RS256/HS256/ES256',         enabled: true,  configSchema: {} },
  { id: 'plg_002', name: 'Key Auth',            slug: 'key-auth',              category: 'auth',          icon: Key,             description: 'API Key authentication via header or query param',    enabled: true,  configSchema: {} },
  { id: 'plg_003', name: 'OAuth2',              slug: 'oauth2',                category: 'auth',          icon: ShieldCheck,     description: 'Full OAuth2 flows with PKCE support',                 enabled: false, configSchema: {} },
  { id: 'plg_004', name: 'mTLS',                slug: 'mtls',                  category: 'auth',          icon: Lock,            description: 'Mutual TLS client certificate verification',           enabled: false, configSchema: {} },
  { id: 'plg_005', name: 'LDAP Auth',           slug: 'ldap-auth',             category: 'auth',          icon: Building2,       description: 'Authenticate against LDAP/Active Directory',           enabled: false, configSchema: {} },
  { id: 'plg_006', name: 'Rate Limiting',       slug: 'rate-limiting',         category: 'traffic',       icon: Gauge,           description: 'Limit requests per minute/hour/day',                  enabled: true,  configSchema: {} },
  { id: 'plg_007', name: 'Throttling',          slug: 'throttling',            category: 'traffic',       icon: Activity,        description: 'Smooth traffic with leaky bucket queuing',             enabled: false, configSchema: {} },
  { id: 'plg_008', name: 'Circuit Breaker',     slug: 'circuit-breaker',       category: 'traffic',       icon: Cpu,             description: 'Trip on error threshold, auto-recover',               enabled: true,  configSchema: {} },
  { id: 'plg_009', name: 'Request Size Limit',  slug: 'request-size-limiting', category: 'traffic',       icon: Package,         description: 'Reject oversized request bodies',                     enabled: true,  configSchema: {} },
  { id: 'plg_010', name: 'Proxy Cache',         slug: 'proxy-cache',           category: 'traffic',       icon: HardDrive,       description: 'Cache responses at the gateway layer',                enabled: false, configSchema: {} },
  { id: 'plg_011', name: 'Request Transform',   slug: 'request-transformer',   category: 'transform',     icon: ArrowRightLeft,  description: 'Modify headers, params, body in-flight',              enabled: true,  configSchema: {} },
  { id: 'plg_012', name: 'Response Transform',  slug: 'response-transformer',  category: 'transform',     icon: Repeat2,         description: 'Modify response headers and body fields',              enabled: true,  configSchema: {} },
  { id: 'plg_013', name: 'Correlation ID',      slug: 'correlation-id',        category: 'transform',     icon: Hash,            description: 'Inject unique correlation IDs into requests',          enabled: true,  configSchema: {} },
  { id: 'plg_014', name: 'OpenAPI Validation',  slug: 'openapi-validation',    category: 'security',      icon: FileCheck2,      description: 'Validate requests against OpenAPI spec',              enabled: false, configSchema: {} },
  { id: 'plg_015', name: 'IP Restriction',      slug: 'ip-restriction',        category: 'security',      icon: Ban,             description: 'Allow/deny by IP or CIDR range',                      enabled: false, configSchema: {} },
  { id: 'plg_016', name: 'CORS',                slug: 'cors',                  category: 'security',      icon: Globe,           description: 'Cross-Origin Resource Sharing headers',               enabled: true,  configSchema: {} },
  { id: 'plg_017', name: 'Prometheus',          slug: 'prometheus',            category: 'observability',  icon: BarChart2,       description: 'Export metrics to Prometheus endpoint',               enabled: true,  configSchema: {} },
  { id: 'plg_018', name: 'HTTP Log',            slug: 'http-log',              category: 'observability',  icon: Server,          description: 'Send request logs to HTTP endpoint',                  enabled: true,  configSchema: {} },
  { id: 'plg_019', name: 'Zipkin Tracing',      slug: 'zipkin',                category: 'observability',  icon: GitMerge,        description: 'Distributed tracing with Zipkin/Jaeger',              enabled: false, configSchema: {} },
  { id: 'plg_020', name: 'File Log',            slug: 'file-log',              category: 'observability',  icon: FileText,        description: 'Write logs to a file on the host',                    enabled: false, configSchema: {} },
]
