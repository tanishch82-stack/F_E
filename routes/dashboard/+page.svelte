<!-- Dynamic Border Dashboard Page -->
<script>
  import {
    user,
    borderType,
    vehicleEntries,
    flightEntries,
    shipEntries,
  } from "$lib/stores.js";
  import StatCard from "$lib/components/StatCard.svelte";
  import VehicleTable from "$lib/components/VehicleTable.svelte";
  import FlightTable from "$lib/components/FlightTable.svelte";
  import ShipTable from "$lib/components/ShipTable.svelte";
  import ModuleCard from "$lib/components/ModuleCard.svelte";
  import { goto } from "$app/navigation";
  import { fade, slide } from "svelte/transition";
  import { quintOut } from "svelte/easing";

  // Redirect to login if not authenticated
  $: if (!$user.isAuthenticated) {
    goto("/");
  }

  // Dashboard configuration based on border type
  const dashboardConfig = {
    Land: {
      title: "Land Border Dashboard",
      subtitle: "Ground crossing activity overview.",
      icon: "🚗",
      stats: {
        checkType: "Vehicles Checked",
        checked: 1247,
        successRate: 96.8,
        flaggedToday: 12,
        avgProcessing: "2m 14s",
      },
      tableTitle: "Vehicle Entries",
    },
    Air: {
      title: "Air Border Dashboard",
      subtitle: "Airport terminal activity overview.",
      icon: "✈️",
      stats: {
        checkType: "Passengers Checked",
        checked: 3284,
        successRate: 98.2,
        flaggedToday: 8,
        avgProcessing: "1m 45s",
      },
      tableTitle: "Flight Entries",
    },
    Sea: {
      title: "Sea Border Dashboard",
      subtitle: "Maritime port activity overview.",
      icon: "🚢",
      stats: {
        checkType: "Vessels Checked",
        checked: 542,
        successRate: 97.1,
        flaggedToday: 5,
        avgProcessing: "5m 30s",
      },
      tableTitle: "Ship Entries",
    },
  };

  $: currentConfig = dashboardConfig[$borderType] || dashboardConfig["Land"];
</script>

<div class="px-6 py-8 md:px-12">
  <!-- Header Section with Icon -->
  <div class="mb-8 animate-fade-in">
    <div class="flex items-center gap-3 mb-2">
      <span class="text-4xl">{currentConfig.icon}</span>
      <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
        {currentConfig.title}
      </h1>
    </div>
    <p class="text-gray-600 text-lg mt-2">{currentConfig.subtitle}</p>
  </div>

  <!-- Statistics Grid -->
  <div
    class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 animate-fade-in"
  >
    <StatCard
      label={currentConfig.stats.checkType}
      value={currentConfig.stats.checked}
      unit=""
    />
    <StatCard
      label="Success Rate"
      value={currentConfig.stats.successRate}
      unit="%"
    />
    <StatCard
      label="Flagged Today"
      value={currentConfig.stats.flaggedToday}
      unit=""
    />
    <StatCard
      label="Avg. Processing"
      value={currentConfig.stats.avgProcessing}
      unit=""
    />
  </div>

  <!-- Data Entries Section - Dynamic based on Border Type -->
  <div class="mb-10">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">
      {currentConfig.tableTitle}
    </h2>

    {#if $borderType === "Land"}
      <VehicleTable entries={$vehicleEntries} />
    {:else if $borderType === "Air"}
      <FlightTable entries={$flightEntries} />
    {:else if $borderType === "Sea"}
      <ShipTable entries={$shipEntries} />
    {/if}
  </div>

  <!-- Document Submission Section -->
  <div class="mb-10">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">
      📄 Document Submission
    </h2>
    <p class="text-gray-600 text-lg mb-6">
      Submit required documents for border crossing clearance.
    </p>
    <div
      class="card p-8 md:p-10 text-center bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 hover:shadow-lg transition-all animate-fade-in"
    >
      <div class="text-5xl mb-4">📋</div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Get Started</h3>
      <p class="text-gray-600 mb-6">
        Begin your document submission process. Select your nationality and
        travel purpose to see required documents.
      </p>
      <button
        on:click={() => goto("/document-form")}
        class="btn-primary inline-block"
      >
        Start Document Submission
      </button>
    </div>
  </div>

  <!-- Module Selection Section -->
  <div class="mb-10">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
    <p class="text-gray-600 text-lg mb-6">
      Select a module to begin processing.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      <ModuleCard
        title="Entry Control"
        description="Inbound traveler processing"
        icon="entry"
        onClick={() => goto("/entry-control")}
      />
      <ModuleCard
        title="Exit Monitoring"
        description="Outbound departure checks"
        icon="exit"
        onClick={() => goto("/exit-monitoring")}
      />
      <ModuleCard
        title="Manual Review"
        description="Flagged cases & overrides"
        icon="review"
        onClick={() => goto("/manual-review")}
      />
    </div>
  </div>
</div>

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  :global(.animate-fade-in) {
    animation: fadeIn 0.5s ease-out forwards;
  }
</style>
