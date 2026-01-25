import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PROFESSIONS, STYLES, SITUATIONS } from './templateConstants';

interface FilterBarProps {
  professionFilter: string;
  setProfessionFilter: (filter: string) => void;
  styleFilter: string;
  setStyleFilter: (filter: string) => void;
  situationFilter: string;
  setSituationFilter: (filter: string) => void;
}

export default function FilterBar({
  professionFilter,
  setProfessionFilter,
  styleFilter,
  setStyleFilter,
  situationFilter,
  setSituationFilter
}: FilterBarProps) {
  return (
    <div className="space-y-6">
      {/* Profession Filter */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Profession</h3>
        <Tabs value={professionFilter} onValueChange={setProfessionFilter}>
          <TabsList className="flex flex-wrap gap-2 bg-transparent p-0 h-auto">
            <TabsTrigger
              value="all"
              className="rounded-full px-4 py-2 bg-white border border-gray-200 text-gray-700 data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:border-gray-900"
            >
              Toutes
            </TabsTrigger>
            {PROFESSIONS.map((profession) => (
              <TabsTrigger
                key={profession.id}
                value={profession.id}
                className="rounded-full px-4 py-2 bg-white border border-gray-200 text-gray-700 data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:border-gray-900"
              >
                {profession.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Style Filter */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Style</h3>
        <Tabs value={styleFilter} onValueChange={setStyleFilter}>
          <TabsList className="flex flex-wrap gap-2 bg-transparent p-0 h-auto">
            <TabsTrigger
              value="all"
              className="rounded-full px-4 py-2 bg-white border border-gray-200 text-gray-700 data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:border-gray-900"
            >
              Tous
            </TabsTrigger>
            {STYLES.map((style) => (
              <TabsTrigger
                key={style.id}
                value={style.id}
                className="rounded-full px-4 py-2 bg-white border border-gray-200 text-gray-700 data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:border-gray-900"
              >
                {style.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Situation Filter */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Situation</h3>
        <Tabs value={situationFilter} onValueChange={setSituationFilter}>
          <TabsList className="flex flex-wrap gap-2 bg-transparent p-0 h-auto">
            <TabsTrigger
              value="all"
              className="rounded-full px-4 py-2 bg-white border border-gray-200 text-gray-700 data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:border-gray-900"
            >
              Toutes
            </TabsTrigger>
            {SITUATIONS.map((situation) => (
              <TabsTrigger
                key={situation.id}
                value={situation.id}
                className="rounded-full px-4 py-2 bg-white border border-gray-200 text-gray-700 data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:border-gray-900"
              >
                {situation.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
