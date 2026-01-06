import { Link, useParams } from 'react-router-dom';
import { categories } from '@/data/products';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const CategoryBar = () => {
  const { categoryId } = useParams();
  const activeCategory = categoryId || 'all';

  return (
    <div className="bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-2 py-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={category.id === 'all' ? '/' : `/category/${category.id}`}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 min-w-[72px] ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted hover:bg-secondary text-foreground'
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="text-xs font-medium">{category.name}</span>
              </Link>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="invisible" />
        </ScrollArea>
      </div>
    </div>
  );
};

export default CategoryBar;
