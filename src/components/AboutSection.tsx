import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface CloudService {
  id: string;
  name: string;
  category: 'Compute' | 'Storage' | 'Network' | 'Security';
  role: string;
  icon: string;
}

const SERVICES: CloudService[] = [
  {
    id: 'ec2',
    name: 'Amazon EC2',
    category: 'Compute',
    role: 'Elastic virtual servers configured in campus deployment labs.',
    icon: '/aws/ec2.svg',
  },
  {
    id: 'lambda',
    name: 'AWS Lambda',
    category: 'Compute',
    role: 'Serverless Python & Node functions that scale automatically.',
    icon: '/aws/lambda.svg',
  },
  {
    id: 's3',
    name: 'Amazon S3',
    category: 'Storage',
    role: 'Object storage & static site hosting covered in hands-on workshops.',
    icon: '/aws/s3.svg',
  },
  {
    id: 'apigateway',
    name: 'API Gateway',
    category: 'Network',
    role: 'Managed REST & HTTP routing in front of cloud backends.',
    icon: '/aws/apigateway.svg',
  },
  {
    id: 'dynamodb',
    name: 'DynamoDB',
    category: 'Storage',
    role: 'Single-digit millisecond NoSQL tables for student projects.',
    icon: '/aws/dynamodb.svg',
  },
  {
    id: 'cloudfront',
    name: 'CloudFront',
    category: 'Network',
    role: 'Global edge CDN caching & HTTPS delivery.',
    icon: '/aws/cloudfront.svg',
  },
  {
    id: 'vpc',
    name: 'Amazon VPC',
    category: 'Network',
    role: 'Isolated subnets, route tables & cloud networking basics.',
    icon: '/aws/vpc.svg',
  },
  {
    id: 'iam',
    name: 'AWS IAM',
    category: 'Security',
    role: 'Least-privilege roles & identity boundaries.',
    icon: '/aws/iam.svg',
  },
  {
    id: 'rds',
    name: 'Amazon RDS',
    category: 'Storage',
    role: 'Managed relational databases without manual server maintenance.',
    icon: '/aws/rds.svg',
  },
  {
    id: 'ecs',
    name: 'Amazon ECS',
    category: 'Compute',
    role: 'Container orchestration for modern microservices.',
    icon: '/aws/ecs.svg',
  },
  {
    id: 'cloudwatch',
    name: 'CloudWatch',
    category: 'Security',
    role: 'Live logs, metrics & observability for deployed apps.',
    icon: '/aws/cloudwatch.svg',
  },
  {
    id: 'route53',
    name: 'Route 53',
    category: 'Network',
    role: 'Scalable cloud DNS & custom domain routing.',
    icon: '/aws/route53.svg',
  },
  {
    id: 'sqs',
    name: 'Amazon SQS',
    category: 'Compute',
    role: 'Decoupled message queues for resilient architectures.',
    icon: '/aws/sqs.svg',
  },
  {
    id: 'sns',
    name: 'Amazon SNS',
    category: 'Network',
    role: 'Pub/sub notifications & event fan-out pipelines.',
    icon: '/aws/sns.svg',
  },
  {
    id: 'elasticache',
    name: 'ElastiCache',
    category: 'Storage',
    role: 'In-memory caching for high-throughput backends.',
    icon: '/aws/elasticache.svg',
  },
  {
    id: 'shield',
    name: 'AWS Shield',
    category: 'Security',
    role: 'Managed DDoS protection at the network edge.',
    icon: '/aws/shield.svg',
  },
];

// Fibonacci sphere unit vectors for even 3D distribution
const BASE_POINTS = SERVICES.map((_, i) => {
  const n = SERVICES.length;
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
  return {
    x: Math.cos(theta) * Math.sin(phi),
    y: Math.cos(phi),
    z: Math.sin(theta) * Math.sin(phi),
  };
});

// Precompute 3 nearest neighbors per node for a clean geodesic mesh
const EDGES: [number, number][] = (() => {
  const pairs = new Set<string>();
  const list: [number, number][] = [];

  for (let i = 0; i < BASE_POINTS.length; i++) {
    const dists = BASE_POINTS.map((p, j) => {
      if (i === j) return { j, d: Infinity };
      const dx = BASE_POINTS[i].x - p.x;
      const dy = BASE_POINTS[i].y - p.y;
      const dz = BASE_POINTS[i].z - p.z;
      return { j, d: dx * dx + dy * dy + dz * dz };
    }).sort((a, b) => a.d - b.d);

    for (let k = 0; k < 3; k++) {
      const a = Math.min(i, dists[k].j);
      const b = Math.max(i, dists[k].j);
      const key = `${a}-${b}`;
      if (!pairs.has(key)) {
        pairs.add(key);
        list.push([a, b]);
      }
    }
  }
  return list;
})();

const SIMPLE_PILLARS = [
  {
    title: 'Hands-on',
    desc: 'Build & deploy real apps using AWS.',
  },
  {
    title: 'Community',
    desc: 'Collaborate with driven peers at MUJ.',
  },
  {
    title: 'Exposure',
    desc: 'Learn directly from AWS experts.',
  },
];

export default function AboutSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);

  const rotRef = useRef({ x: 0.28, y: 0.4 });
  const velRef = useRef({ x: 0.0008, y: 0.0032 });
  const hoverNodeRef = useRef<number | null>(null);
  const activeIdxRef = useRef<number | null>(null);

  const dragRef = useRef<{
    active: boolean;
    lastX: number;
    lastY: number;
    moved: boolean;
  }>({ active: false, lastX: 0, lastY: 0, moved: false });

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    activeIdxRef.current = hoveredIdx;
    hoverNodeRef.current = hoveredIdx;
  }, [hoveredIdx]);

  // Smooth 60fps 3D projection loop
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const stage = stageRef.current;
      if (stage) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const radius = Math.min(w, h) * 0.35;
        const cx = w * 0.5;
        const cy = h * 0.51;

        if (!dragRef.current.active) {
          const isHovering = hoverNodeRef.current !== null;
          const targetVelY = isHovering ? 0.0005 : 0.003;
          const targetVelX = isHovering ? 0 : 0.0007;

          velRef.current.x += (targetVelX - velRef.current.x) * 0.04;
          velRef.current.y += (targetVelY - velRef.current.y) * 0.04;

          rotRef.current.x += velRef.current.x;
          rotRef.current.y += velRef.current.y;
        }

        const cosX = Math.cos(rotRef.current.x);
        const sinX = Math.sin(rotRef.current.x);
        const cosY = Math.cos(rotRef.current.y);
        const sinY = Math.sin(rotRef.current.y);

        const projected = BASE_POINTS.map((p) => {
          // Rotate around Y
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.x * sinY + p.z * cosY;
          // Rotate around X
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;

          const perspective = 2.6 / (2.6 - z2 * 0.85);
          const sx = cx + x1 * radius * perspective;
          const sy = cy + y2 * radius * perspective;
          const depth = (z2 + 1) * 0.5; // 0 (back) .. 1 (front)

          return { sx, sy, z: z2, depth, perspective };
        });

        // Update SVG edges
        for (let eIdx = 0; eIdx < EDGES.length; eIdx++) {
          const [i, j] = EDGES[eIdx];
          const line = lineRefs.current[eIdx];
          if (!line) continue;

          const a = projected[i];
          const b = projected[j];
          const avgDepth = (a.depth + b.depth) * 0.5;
          const isHighlighted =
            i === activeIdxRef.current || j === activeIdxRef.current;

          line.setAttribute('x1', a.sx.toFixed(1));
          line.setAttribute('y1', a.sy.toFixed(1));
          line.setAttribute('x2', b.sx.toFixed(1));
          line.setAttribute('y2', b.sy.toFixed(1));

          if (isHighlighted) {
            line.setAttribute('stroke', 'rgba(155, 92, 255, 0.72)');
            line.setAttribute('stroke-width', '1.6');
          } else {
            const alpha = 0.04 + avgDepth * 0.14;
            line.setAttribute('stroke', `rgba(17, 17, 17, ${alpha.toFixed(3)})`);
            line.setAttribute('stroke-width', '1');
          }
        }

        // Update 3D node transforms
        for (let i = 0; i < projected.length; i++) {
          const el = nodeRefs.current[i];
          if (!el) continue;

          const p = projected[i];
          const isSelected = i === activeIdxRef.current;

          const scale = (0.64 + p.depth * 0.44) * (isSelected ? 1.16 : 1);
          const opacity = 0.28 + p.depth * 0.72;

          el.style.transform = `translate3d(${p.sx.toFixed(1)}px, ${p.sy.toFixed(
            1
          )}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(p.depth * 100) + (isSelected ? 50 : 0));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;

    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    if (Math.hypot(dx, dy) > 2) {
      dragRef.current.moved = true;
    }

    rotRef.current.y += dx * 0.0075;
    rotRef.current.x -= dy * 0.0075;
    velRef.current.y = dx * 0.0035;
    velRef.current.x = -dy * 0.0035;

    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const hoveredService = hoveredIdx !== null ? SERVICES[hoveredIdx] : null;

  return (
    <section id="about" className="scroll-mt-16 py-16 sm:py-24 border-b border-black/10">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* LEFT: Clean, Simple Editorial About */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-[1.03] mb-6 text-[#111111]">
            About
            <br className="hidden lg:block" />
            <span className="text-[#9b5cff] lg:block ml-2 lg:ml-0">
              AWS Student Builder Group
            </span>
          </h2>

          <div className="space-y-4 text-[#5f5f5f] text-sm md:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
            <p>
              AWS Student Builder Group at Manipal University Jaipur is a student-led community dedicated to bridging classroom theory and practical cloud engineering. In campus workshops, students open their laptops to configure real AWS environments, build backend services, and deploy live applications.
            </p>
            <p>
              Alongside hands-on labs, members team up for campus hackathons, join study jams for AWS certifications, and learn directly from invited AWS Solutions Architects, Developer Advocates, and Community Builders.
            </p>
          </div>

          {/* Clean Top-Ruled 3-Column Summary */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-black/10 max-w-lg mx-auto lg:mx-0 text-left">
            {SIMPLE_PILLARS.map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-bold text-[#111111] mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#666666] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Interactive 3D Draggable AWS Service Sphere */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl bg-white border border-black/10 overflow-hidden shadow-xs">
            {/* 3D Sphere Stage */}
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={() => {
                handlePointerUp();
                setHoveredIdx(null);
              }}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className="relative h-[360px] sm:h-[430px] bg-white aws-grid-bg overflow-hidden cursor-grab active:cursor-grabbing select-none"
            >
              <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71717a] z-10 pointer-events-none">
                <span>AWS Cloud Constellation</span>
                <span>Drag to spin · Hover node</span>
              </div>
              {/* Geodesic SVG Edges */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {EDGES.map(([i, j], idx) => (
                  <line
                    key={`${i}-${j}`}
                    ref={(el) => {
                      lineRefs.current[idx] = el;
                    }}
                    stroke="rgba(17,17,17,0.1)"
                    strokeWidth="1"
                  />
                ))}
              </svg>

              {/* 16 Orbiting AWS Service Nodes */}
              {SERVICES.map((svc, idx) => {
                const isHovered = idx === hoveredIdx;

                return (
                  <button
                    key={svc.id}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => {
                      if (hoveredIdx === idx) {
                        setHoveredIdx(null);
                      }
                    }}
                    onClick={() => {
                      if (!dragRef.current.moved) {
                        setHoveredIdx((prev) => (prev === idx ? null : idx));
                      }
                    }}
                    aria-label={svc.name}
                    className={`absolute top-0 left-0 p-2 rounded-xl bg-white border transition-colors cursor-pointer group ${
                      isHovered
                        ? 'border-[#9b5cff] shadow-[0_6px_20px_rgba(155,92,255,0.22)] ring-2 ring-[#9b5cff]/25'
                        : 'border-black/12 shadow-xs hover:border-[#9b5cff]/60'
                    }`}
                  >
                    <img
                      src={svc.icon}
                      alt={svc.name}
                      draggable={false}
                      className="w-6 h-6 sm:w-7 sm:h-7 object-contain pointer-events-none"
                    />
                  </button>
                );
              })}

              {/* Hover-Only Floating Description */}
              {hoveredService && (
                <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-max sm:max-w-[90%] z-[200] px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-xs border border-black/12 shadow-md flex items-center gap-2.5">
                  <img
                    src={hoveredService.icon}
                    alt={hoveredService.name}
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  <div className="text-xs text-[#52525b] leading-snug">
                    <strong className="text-[#111111] font-semibold">
                      {hoveredService.name}:
                    </strong>{' '}
                    {hoveredService.role}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
