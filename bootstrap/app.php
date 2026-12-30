<?php

declare(strict_types=1);

use App\Exceptions\MachineUnavailableException;
use App\Exceptions\ReservationNotCancellableException;
use App\Exceptions\ReturnNotAllowedException;
use App\Http\Messages\ReservationMessages;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Refusals are part of normal use. They become a message for the user and need no log entry.
        $exceptions->dontReport([
            MachineUnavailableException::class,
            ReservationNotCancellableException::class,
            ReturnNotAllowedException::class,
        ]);

        $exceptions->render(fn (MachineUnavailableException $exception) => back()
            ->withErrors(['machineId' => (new ReservationMessages)->machineUnavailable($exception->conflict)]));

        $exceptions->render(fn (ReservationNotCancellableException $exception) => Inertia::flash('messages', [
            (new ReservationMessages)->notCancellable($exception->state),
        ])->back());

        $exceptions->render(fn (ReturnNotAllowedException $exception) => back()
            ->withErrors(['returnedOn' => (new ReservationMessages)->returnNotAllowed($exception)]));

        // While developing, the detailed error page of Laravel is more useful for a technical fault.
        $exceptions->respond(function (Response $response, Throwable $exception, Request $request): Response {
            $status = $response->getStatusCode();
            $isHandled = $status === 404 || (in_array($status, [500, 503], true) && ! config('app.debug'));

            return $isHandled && ! $request->expectsJson()
                ? Inertia::render('error/index', ['isNotFound' => $status === 404])->toResponse($request)->setStatusCode($status)
                : $response;
        });
    })->create();
