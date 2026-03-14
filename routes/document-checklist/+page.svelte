<!-- Document Checklist Page -->
<script>
  import { documentForm } from "$lib/stores.js";
  import { getDocumentRequirements } from "$lib/documentRequirements.js";
  import { goto } from "$app/navigation";
  import DocumentUploadCard from "$lib/components/DocumentUploadCard.svelte";

  let documents = [];
  let completedCount = 0;
  let totalRequired = 0;
  let showAllCompleted = false;

  $: {
    if ($documentForm.nationality && $documentForm.caseType) {
      documents = getDocumentRequirements(
        $documentForm.nationality,
        $documentForm.caseType,
      );
      totalRequired = documents.filter((d) => d.required).length;
    }
  }

  const handleDocumentUpload = (event) => {
    const { documentId, validated, validationStatus, extractedData } =
      event.detail;
    const doc = documents.find((d) => d.id === documentId);
    if (doc) {
      doc.uploaded = true;
      doc.validated = validated;
      doc.validationStatus = validationStatus;
      doc.extractedData = extractedData;

      // Update completed count
      completedCount = documents.filter(
        (d) => d.uploaded && d.validationStatus === "success",
      ).length;

      // Check if all required documents are done
      showAllCompleted = documents.every(
        (d) => !d.required || (d.uploaded && d.validationStatus === "success"),
      );

      documents = documents; // Trigger reactivity
    }
  };
</script>

{#if $documentForm.nationality && $documentForm.caseType}
  <div class="px-6 py-8 md:px-12">
    <!-- Header -->
    <div class="mb-8">
      <button
        on:click={() => goto("/document-form")}
        class="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 mb-4"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Change Selections
      </button>

      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Document Checklist
          </h1>
          <p class="text-gray-600 text-lg">
            <strong>{$documentForm.nationality}</strong> •
            <strong>{$documentForm.caseType}</strong>
          </p>
        </div>
        <div class="text-right">
          <p class="text-sm text-gray-600 mb-1">Progress</p>
          <p class="text-3xl font-bold text-blue-600">
            {completedCount}/{documents.length}
          </p>
        </div>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="mb-8 animate-fade-in">
      <div class="flex items-center justify-between mb-2">
        <p class="text-sm font-semibold text-gray-700">
          Document Submission Progress
        </p>
        <p class="text-sm font-bold text-blue-600">{progressPercentage}%</p>
      </div>
      <div
        class="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-sm"
      >
        <div
          class="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-500 ease-out rounded-full"
          style="width: {progressPercentage}%"
        />
      </div>
    </div>

    <!-- Info Boxes -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <div class="card p-4 bg-blue-50 border border-blue-200">
        <p class="text-sm text-blue-900">
          <strong>📋 Required Documents:</strong>
          {totalRequired} must be submitted
        </p>
      </div>
      <div class="card p-4 bg-yellow-50 border border-yellow-200">
        <p class="text-sm text-yellow-900">
          <strong>⭐ Optional Documents:</strong>
          {documents.filter((d) => !d.required).length} to strengthen your case
        </p>
      </div>
    </div>

    <!-- Required Documents Section -->
    {#if documents.filter((d) => d.required).length > 0}
      <div class="mb-10">
        <h2
          class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"
        >
          <span class="text-red-600">📌</span> Required Documents
        </h2>
        <div class="space-y-6">
          {#each documents.filter((d) => d.required) as doc (doc.id)}
            <div
              class="animate-fade-in"
              style="animation-delay: {doc.id.charCodeAt(0) * 50}ms"
            >
              <DocumentUploadCard
                document={doc}
                on:upload={handleDocumentUpload}
              />
            </div>
          {/each}
        </div>
      </div>
    {/if}

    <!-- Optional Documents Section -->
    {#if documents.filter((d) => !d.required).length > 0}
      <div class="mb-10">
        <h2
          class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"
        >
          <span>⭐</span> Optional Documents
        </h2>
        <p class="text-gray-600 mb-6">
          These documents are optional but may help strengthen your application.
        </p>
        <div class="space-y-6">
          {#each documents.filter((d) => !d.required) as doc (doc.id)}
            <div
              class="animate-fade-in"
              style="animation-delay: {doc.id.charCodeAt(0) * 50}ms"
            >
              <DocumentUploadCard
                document={doc}
                on:upload={handleDocumentUpload}
              />
            </div>
          {/each}
        </div>
      </div>
    {/if}

    <!-- Completion Message -->
    {#if showAllCompleted}
      <div
        class="mt-12 card p-8 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 text-center animate-pulse"
      >
        <div class="text-6xl mb-4">✅</div>
        <h3 class="text-2xl font-bold text-green-900 mb-2">
          All Required Documents Submitted!
        </h3>
        <p class="text-green-700 mb-6">
          Your documents have been validated successfully. You're all set for
          border crossing.
        </p>
        <button
          on:click={() => goto("/dashboard")}
          class="btn-primary inline-block"
        >
          Return to Dashboard
        </button>
      </div>
    {:else if completedCount > 0}
      <div
        class="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg text-center"
      >
        <p class="text-blue-900">
          <strong>Great progress!</strong>
          {completedCount}/{documents.length} documents completed. Continue uploading
          to complete your submission.
        </p>
      </div>
    {/if}
  </div>
{:else}
  <!-- Redirect to form if no selections -->
  <div class="flex items-center justify-center min-h-screen">
    <div class="text-center">
      <p class="text-gray-600 mb-4">No selections found. Redirecting...</p>
      <!-- Auto-redirect in component mount -->
    </div>
  </div>
  <script>
    import { goto } from "$app/navigation";
    goto("/document-form");
  </script>
{/if}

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

  :global(.animate-pulse) {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
</style>
