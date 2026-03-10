import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Plus, Search, MapPin } from "lucide-react";

export default async function PropertiesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const properties = await prisma.property.findMany({
    where: { ownerId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Properties Inventory
          </h2>
          <p className="text-sm text-slate-400">Manage your active listings</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.length === 0 ? (
          <div className="col-span-full py-20 text-center border border-dashed border-slate-800 rounded-xl bg-slate-900/50">
            <h3 className="text-lg font-medium text-white mb-2">
              No properties yet
            </h3>
            <p className="text-slate-400 mb-6">
              Start building your inventory to match with leads.
            </p>
            <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Add First Property
            </button>
          </div>
        ) : (
          properties.map((property) => (
            <div
              key={property.id}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-colors group"
            >
              <div className="aspect-video bg-slate-800 relative flex items-center justify-center p-6 text-center">
                <div className="text-slate-500 font-medium">
                  Image Placeholder
                </div>
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur text-white text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                  {property.type}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-blue-400 transition-colors">
                  {property.title}
                </h3>
                <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-4">
                  <MapPin className="w-4 h-4 shrink-0 text-slate-500" />
                  <span className="truncate">{property.location}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div className="text-blue-400 font-bold text-lg">
                    {property.price}
                  </div>
                  <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
