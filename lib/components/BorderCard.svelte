<!-- Border Selection Card Component -->
<script>
  export let title = "";
  export let description = "";
  export let icon = "truck";
  export let isLocked = false;
  export let isSelected = false;
  export let onClick = () => {};

  const handleClick = () => {
    if (!isLocked) {
      onClick();
    }
  };

  // Get gradient and colors based on icon type
  const styleConfig = {
    truck: {
      gradient: "from-green-100 to-emerald-50",
      borderColor: "border-green-400",
      selectedBg: "from-green-50 to-emerald-100",
      selectedBorder: "border-green-600",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      emoji: "🚗",
    },
    plane: {
      gradient: "from-blue-100 to-sky-50",
      borderColor: "border-blue-400",
      selectedBg: "from-blue-50 to-sky-100",
      selectedBorder: "border-blue-600",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      emoji: "✈️",
    },
    ship: {
      gradient: "from-purple-100 to-indigo-50",
      borderColor: "border-purple-400",
      selectedBg: "from-purple-50 to-indigo-100",
      selectedBorder: "border-purple-600",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      emoji: "🚢",
    },
  };

  $: style = styleConfig[icon] || styleConfig["truck"];
</script>

<button
  on:click={handleClick}
  disabled={isLocked}
  class="relative w-full h-56 rounded-2xl border-2 transition-all cursor-pointer overflow-hidden group
		{isSelected
    ? `bg-gradient-to-br ${style.selectedBg} ${style.selectedBorder} shadow-lg`
    : `bg-gradient-to-br ${style.gradient} ${style.borderColor} hover:shadow-md`}
		{isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}"
>
  <!-- Background Effect -->
  <div
    class="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"
  />

  <!-- Content -->
  <div
    class="relative flex flex-col items-center justify-center h-full gap-5 p-6 z-10"
  >
    <!-- Large Emoji Icon -->
    <div class="text-6xl animate-bounce">{style.emoji}</div>

    <!-- Title -->
    <h3 class="text-2xl font-bold text-gray-800">{title}</h3>

    <!-- Description -->
    <p class="text-sm text-gray-600 text-center font-medium">{description}</p>

    <!-- Selected Indicator -->
    {#if isSelected}
      <div class="mt-2 flex items-center gap-2">
        <svg
          class="w-5 h-5 text-green-600 animate-bounce"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
        <span class="text-sm font-semibold text-green-600">SELECTED</span>
      </div>
    {/if}
  </div>

  <!-- Locked Badge -->
  {#if isLocked}
    <div
      class="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg"
    >
      🔒 LOCKED
    </div>
  {/if}

  <!-- Glow Effect on Selection -->
  {#if isSelected}
    <div
      class="absolute inset-0 border-2 {style.selectedBorder} rounded-2xl animate-pulse"
    />
  {/if}
</button>

<style>
  @keyframes bounce {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  :global(.animate-bounce) {
    animation: bounce 2s infinite;
  }
</style>
