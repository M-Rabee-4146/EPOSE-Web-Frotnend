import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Shop Owner",
    company: "RK Bike Parts, Delhi",
    content: "EPOSE has completely transformed my business. The khata feature helps me track all credit customers easily, and thermal printing is super fast. No internet needed - perfect!",
    rating: 5,
    initials: "RK"
  },
  {
    name: "Amit Patel",
    role: "Proprietor",
    company: "Speedway Spares, Mumbai",
    content: "Excel bulk import saved me weeks of work. I uploaded 500+ products in minutes. Sales reports with graphs help me understand my business better. Worth every rupee!",
    rating: 5,
    initials: "AP"
  },
  {
    name: "Suresh Sharma",
    role: "Business Owner",
    company: "Sharma Motors, Bangalore",
    content: "Best investment for my shop. The offline feature means no tension about internet. Bill printing is instant, and the backup feature keeps my data safe. Highly recommended!",
    rating: 5,
    initials: "SS"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0F5156] mb-6">
            Trusted by Bike Shop Owners
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            See what bike spare parts retailers across India are saying about EPOSE.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#7FD4A8] transition-colors">
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#7FD4A8] text-[#7FD4A8]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-8">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 bg-[#0F5156] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-sm">{testimonial.initials}</span>
                </div>
                <div>
                  <div className="font-semibold text-[#0F5156]">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
